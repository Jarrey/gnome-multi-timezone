'use strict';

import Clutter from 'gi://Clutter';
import Gio from 'gi://Gio';
import GLib from 'gi://GLib';
import Soup from 'gi://Soup';
import St from 'gi://St';

import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

const SCHEMA_ID = 'org.gnome.shell.extensions.multi-timezone';
const FALLBACK_ZONE = 'UTC';

function pad2(value) {
    return value < 10 ? `0${value}` : `${value}`;
}

/** "America/Argentina/Buenos_Aires" -> "Buenos Aires" */
function cityFromZoneId(zoneId) {
    const last = zoneId.split('/').pop();
    return last.replaceAll('_', ' ');
}

/**
 * A zones entry looks like "Asia/Shanghai", "Asia/Shanghai|北京" or
 * "Asia/Shanghai|北京|1816670" (the last field is an OpenWeatherMap city ID).
 * Returns null when the entry is empty or not a valid timezone.
 */
function parseZoneEntry(entry) {
    const text = entry.trim();
    if (!text)
        return null;

    const parts = text.split('|');
    const zoneId = parts[0].trim();
    let label = '';
    let weatherCityId = null;

    if (parts.length >= 2) {
        const last = parts[parts.length - 1].trim();
        if (parts.length >= 3 && /^\d+$/.test(last)) {
            const id = Number.parseInt(last, 10);
            if (id > 0)
                weatherCityId = id;
            label = parts.slice(1, -1).join('|').trim();
        } else {
            label = parts.slice(1).join('|').trim();
        }
    }
    if (!zoneId)
        return null;

    const tz = GLib.TimeZone.new_identifier(zoneId);
    if (!tz)
        return null;

    if (!label)
        label = cityFromZoneId(zoneId);

    return {zoneId, label, weatherCityId, tz};
}

/** g_date_time_get_utc_offset() returns microseconds. */
function utcOffsetText(dateTime) {
    const totalSeconds = Math.round(dateTime.get_utc_offset() / 1000000);
    const sign = totalSeconds < 0 ? '-' : '+';
    const abs = Math.abs(totalSeconds);
    const hours = Math.floor(abs / 3600);
    const minutes = Math.floor((abs % 3600) / 60);

    return minutes > 0
        ? `UTC${sign}${hours}:${pad2(minutes)}`
        : `UTC${sign}${hours}`;
}

function formatTime(dateTime, use24h, showSeconds) {
    const hours = dateTime.get_hour();
    const minutes = dateTime.get_minute();

    let text;
    if (use24h) {
        text = `${pad2(hours)}:${pad2(minutes)}`;
    } else {
        const hours12 = hours % 12 === 0 ? 12 : hours % 12;
        text = `${hours12}:${pad2(minutes)}`;
    }

    if (showSeconds)
        text += `:${pad2(dateTime.get_second())}`;

    if (!use24h)
        text += hours < 12 ? ' AM' : ' PM';

    return text;
}

function formatDate(dateTime) {
    // e.g. "12/12 五" (the weekday is localized by the system locale)
    return dateTime.format('%m/%d %a');
}

/** City name used for the OpenWeatherMap query, or null if there is none. */
function weatherCityFromZoneId(zoneId) {
    if (!zoneId.includes('/') || zoneId.startsWith('Etc/'))
        return null;
    return cityFromZoneId(zoneId) || null;
}

/** Cache key for an entry's weather data, or null when weather is disabled. */
function weatherKeyFor(entry) {
    if (entry.weatherCityId)
        return `id:${entry.weatherCityId}`;
    const city = weatherCityFromZoneId(entry.zoneId);
    return city ? `q:${city.toLowerCase()}` : null;
}

/** OpenWeatherMap query string for an entry (city ID is preferred). */
function weatherQueryFor(entry) {
    if (entry.weatherCityId)
        return `id=${entry.weatherCityId}`;
    const city = weatherCityFromZoneId(entry.zoneId);
    return city ? `q=${encodeURIComponent(city)}` : null;
}

/** Map an OpenWeatherMap icon code (e.g. "10d") to a symbolic icon. */
function weatherIconName(iconCode) {
    if (!iconCode)
        return null;

    const night = iconCode.endsWith('n');
    switch (iconCode.slice(0, 2)) {
    case '01':
        return night ? 'weather-clear-night-symbolic' : 'weather-clear-symbolic';
    case '02':
        return night ? 'weather-few-clouds-night-symbolic' : 'weather-few-clouds-symbolic';
    case '03':
        return 'weather-few-clouds-symbolic';
    case '04':
        return 'weather-overcast-symbolic';
    case '09':
        return 'weather-showers-scattered-symbolic';
    case '10':
        return 'weather-showers-symbolic';
    case '11':
        return 'weather-storm-symbolic';
    case '13':
        return 'weather-snow-symbolic';
    case '50':
        return 'weather-fog-symbolic';
    default:
        return null;
    }
}

export default class MultiTimezoneExtension extends Extension {
    enable() {
        this._settings = this.getSettings(SCHEMA_ID);
        this._entries = [];
        this._box = null;
        this._container = null;
        this._isChrome = false;
        this._timeoutId = 0;

        this._weatherCache = new Map();
        this._weatherUnits = null;
        this._weatherKey = '';
        this._weatherSignature = null;
        this._weatherGen = 0;
        this._weatherTimeoutId = 0;
        this._weatherCancellable = null;
        this._weatherInFlight = false;
        this._soupSession = null;
        this._weatherErrors = new Set();

        this._settingsHandler = this._settings.connect('changed', () => this._rebuild());
        this._monitorsHandler = Main.layoutManager.connect('monitors-changed',
            () => this._reposition());

        this._rebuild();
    }

    disable() {
        this._teardown();
        this._stopWeather();

        if (this._settingsHandler) {
            this._settings.disconnect(this._settingsHandler);
            this._settingsHandler = 0;
        }
        if (this._monitorsHandler) {
            Main.layoutManager.disconnect(this._monitorsHandler);
            this._monitorsHandler = 0;
        }

        this._settings = null;
        this._entries = [];
        this._soupSession = null;
        this._weatherCache?.clear();
        this._weatherCache = null;
    }

    // ---------------------------------------------------------------- build

    _rebuild() {
        this._teardown();

        const settings = this._settings;

        let zones = settings.get_strv('zones').map(parseZoneEntry).filter(Boolean);
        if (zones.length === 0) {
            const fallback = parseZoneEntry(FALLBACK_ZONE);
            if (fallback)
                zones = [fallback];
        }

        const timeSize = settings.get_int('time-font-size');
        const citySize = settings.get_int('city-font-size');
        const dateSize = Math.max(10, Math.round(timeSize * 0.42));
        const offsetSize = Math.max(9, citySize - 2);
        const timeColor = settings.get_string('text-color');
        const dimColor = settings.get_string('dim-color');
        const showCity = settings.get_boolean('show-city');
        const showOffset = settings.get_boolean('show-offset');
        const showDate = settings.get_boolean('show-date');
        const showBackground = settings.get_boolean('show-background');
        const backgroundOpacity = Math.min(1, Math.max(0, settings.get_double('background-opacity')));
        const showWeather = settings.get_boolean('show-weather') &&
            settings.get_string('weather-api-key').trim() !== '';

        // Without a background the text needs a shadow to stay readable.
        const shadow = showBackground
            ? ''
            : ' text-shadow: 0 1px 3px rgba(0, 0, 0, 0.85), 0 0 10px rgba(0, 0, 0, 0.55);';

        this._box = new St.BoxLayout({
            name: 'multi-timezone-box',
            vertical: true,
            reactive: false,
            track_hover: false,
        });

        let boxStyle = 'padding: 16px 22px; spacing: 10px;';
        if (showBackground) {
            boxStyle += ` background-color: rgba(0, 0, 0, ${backgroundOpacity.toFixed(3)});` +
                        ' border-radius: 16px;';
        }
        this._box.set_style(boxStyle);

        for (const zone of zones) {
            const zoneBox = new St.BoxLayout({
                vertical: true,
                reactive: false,
                x_expand: true,
            });
            zoneBox.set_style('spacing: 2px;');

            // Weather sits right after the city name, on the same line as the time.
            let weatherBox = null;
            let weatherIcon = null;
            let weatherLabel = null;
            if (showWeather) {
                weatherBox = new St.BoxLayout({
                    vertical: false,
                    y_align: Clutter.ActorAlign.CENTER,
                    visible: false,
                });
                weatherBox.set_style('spacing: 8px;');

                weatherIcon = new St.Icon({
                    icon_name: 'weather-few-clouds-symbolic',
                    fallback_icon_name: 'dialog-information-symbolic',
                    icon_size: Math.max(14, citySize + 4),
                });
                weatherIcon.set_style(`color: ${dimColor};${shadow}`);

                weatherLabel = new St.Label({text: ''});
                weatherLabel.set_style(
                    `font-size: ${citySize}px; color: ${dimColor};${shadow}`);
                weatherLabel.y_align = Clutter.ActorAlign.CENTER;

                weatherBox.add_child(weatherIcon);
                weatherBox.add_child(weatherLabel);
            }

            // ---- first line: city + weather ..... time -------------------
            const topRow = new St.BoxLayout({
                vertical: false,
                reactive: false,
                x_expand: true,
            });
            topRow.set_style('spacing: 30px;');

            let cityLabel = null;
            if (showCity || showWeather) {
                const nameBox = new St.BoxLayout({
                    vertical: false,
                    y_align: Clutter.ActorAlign.CENTER,
                });
                // Keep a clear gap between the city name and weather so the
                // weather column stays aligned across all rows.
                nameBox.set_style('spacing: 16px;');

                if (showCity) {
                    cityLabel = new St.Label({text: zone.label});
                    cityLabel.set_style(
                        `font-size: ${citySize}px; font-weight: 600; color: ${dimColor};${shadow}`);
                    cityLabel.y_align = Clutter.ActorAlign.CENTER;
                    nameBox.add_child(cityLabel);
                }

                if (weatherBox)
                    nameBox.add_child(weatherBox);

                topRow.add_child(nameBox);
            }

            const timeLabel = new St.Label({text: '--:--'});
            timeLabel.set_style(
                `font-size: ${timeSize}px; font-weight: 700; color: ${timeColor};` +
                ` font-feature-settings: "tnum" 1;${shadow}`);
            timeLabel.x_expand = true;
            timeLabel.x_align = Clutter.ActorAlign.END;
            topRow.add_child(timeLabel);

            zoneBox.add_child(topRow);

            // ---- second line: UTC offset ..... date + weekday -----------
            let offsetLabel = null;
            let dateLabel = null;
            if (showOffset || showDate) {
                const bottomRow = new St.BoxLayout({
                    vertical: false,
                    reactive: false,
                    x_expand: true,
                });
                bottomRow.set_style('spacing: 12px;');

                if (showOffset) {
                    offsetLabel = new St.Label({text: ''});
                    offsetLabel.set_style(
                        `font-size: ${offsetSize}px; color: ${dimColor};${shadow}`);
                    bottomRow.add_child(offsetLabel);
                }

                if (showDate) {
                    dateLabel = new St.Label({text: ''});
                    dateLabel.set_style(
                        `font-size: ${dateSize}px; color: ${dimColor};${shadow}`);
                    dateLabel.x_expand = true;
                    dateLabel.x_align = Clutter.ActorAlign.END;
                    bottomRow.add_child(dateLabel);
                }

                zoneBox.add_child(bottomRow);
            }

            this._box.add_child(zoneBox);
            const entry = {
                zoneId: zone.zoneId,
                weatherCityId: zone.weatherCityId,
                weatherKey: weatherKeyFor(zone),
                tz: zone.tz,
                cityLabel,
                timeLabel,
                dateLabel,
                offsetLabel,
                weatherBox,
                weatherIcon,
                weatherLabel,
            };
            this._entries.push(entry);
        }

        this._container = new St.Widget({
            name: 'multi-timezone-container',
            layout_manager: new Clutter.BinLayout(),
            reactive: false,
            track_hover: false,
        });
        this._container.add_child(this._box);

        this._addToShell();

        // Give every city label the same width so the weather icons of all
        // rows start at the same horizontal position.
        this._alignCityLabels();

        this._updateTimes();
        this._scheduleTick();
        this._updateWeatherLabels();
        this._setupWeather();
        this._reposition();
    }

    _addToShell() {
        if (this._settings.get_boolean('on-top')) {
            this._addAsChrome();
            return;
        }

        // GNOME 48 exposes the wallpaper container as Meta.BackgroundGroup,
        // which sits below every window: the perfect place for a desktop widget.
        const backgroundGroup = Main.layoutManager._backgroundGroup;

        if (backgroundGroup) {
            backgroundGroup.add_child(this._container);
        } else {
            this._addAsChrome();
        }
    }

    _addAsChrome() {
        Main.layoutManager.addChrome(this._container, {
            affectsInputRegion: false,
            affectsStruts: false,
            trackFullscreen: false,
        });
        this._isChrome = true;
    }

    // ------------------------------------------------------------- position

    _alignCityLabels() {
        const labels = this._entries
            .map(entry => entry.cityLabel)
            .filter(label => label !== null);

        if (labels.length < 2)
            return;

        let maxWidth = 0;
        for (const label of labels) {
            const [, natural] = label.get_preferred_width(-1);
            maxWidth = Math.max(maxWidth, natural);
        }

        if (maxWidth <= 0)
            return;

        for (const label of labels)
            label.set_style(`${label.get_style()} min-width: ${maxWidth}px;`);
    }

    _reposition() {
        if (!this._container || !this._box)
            return;

        const monitor = Main.layoutManager.primaryMonitor;
        if (!monitor)
            return;

        const marginX = this._settings.get_int('margin-x');
        const marginY = this._settings.get_int('margin-y');
        const corner = this._settings.get_string('corner');

        // The container spans the monitor minus the margins; BinLayout then
        // aligns the clock to the requested inner corner.
        this._container.set_position(
            Math.round(monitor.x + marginX),
            Math.round(monitor.y + marginY));
        this._container.set_size(
            Math.max(1, Math.round(monitor.width - 2 * marginX)),
            Math.max(1, Math.round(monitor.height - 2 * marginY)));

        this._box.x_expand = true;
        this._box.y_expand = true;
        this._box.x_align = corner.endsWith('left')
            ? Clutter.ActorAlign.START
            : Clutter.ActorAlign.END;
        this._box.y_align = corner.startsWith('top')
            ? Clutter.ActorAlign.START
            : Clutter.ActorAlign.END;
    }

    // --------------------------------------------------------------- clock

    _updateTimes() {
        if (!this._box || this._entries.length === 0)
            return;

        const use24h = this._settings.get_boolean('use-24h');
        const showSeconds = this._settings.get_boolean('show-seconds');
        const now = GLib.DateTime.new_now_local();

        for (const entry of this._entries) {
            const dateTime = now.to_timezone(entry.tz);
            if (!dateTime)
                continue;

            entry.timeLabel.text = formatTime(dateTime, use24h, showSeconds);
            if (entry.dateLabel)
                entry.dateLabel.text = formatDate(dateTime);
            if (entry.offsetLabel)
                entry.offsetLabel.text = utcOffsetText(dateTime);
        }
    }

    _scheduleTick() {
        this._clearTick();

        const showSeconds = this._settings.get_boolean('show-seconds');
        const now = GLib.DateTime.new_now_local();
        const microSeconds = now.get_microsecond() / 1000;

        // Wake up exactly on the next second (or minute) boundary.
        const delayMs = showSeconds
            ? 1000 - microSeconds
            : (60 - now.get_second()) * 1000 - microSeconds;

        this._timeoutId = GLib.timeout_add(
            GLib.PRIORITY_DEFAULT,
            Math.max(100, Math.round(delayMs) + 20),
            () => {
                this._timeoutId = 0;
                this._updateTimes();
                this._scheduleTick();
                return GLib.SOURCE_REMOVE;
            });
    }

    _clearTick() {
        if (this._timeoutId) {
            GLib.source_remove(this._timeoutId);
            this._timeoutId = 0;
        }
    }

    // ------------------------------------------------------------- weather

    _setupWeather() {
        this._clearWeatherTimer();

        const key = this._settings.get_string('weather-api-key').trim();
        const units = this._settings.get_string('weather-units');
        const enabled = this._settings.get_boolean('show-weather') && key !== '';

        if (!enabled) {
            this._stopWeather();
            this._weatherSignature = null;
            return;
        }

        const weatherKeys = [...new Set(this._entries
            .map(entry => entry.weatherKey)
            .filter(Boolean))];

        const signature = `${key}\n${units}\n${weatherKeys.join(',')}`;
        const configChanged = this._weatherSignature !== signature;
        this._weatherSignature = signature;

        if (this._weatherKey !== key || this._weatherUnits !== units)
            this._weatherCache.clear();
        this._weatherKey = key;
        this._weatherUnits = units;

        const minutes = this._settings.get_int('weather-interval-minutes');

        if (configChanged) {
            this._stopWeather();
            this._weatherErrors.clear();

            if (!this._soupSession) {
                this._soupSession = new Soup.Session({
                    user_agent: 'gnome-multi-timezone/1.0',
                    timeout: 20,
                });
            }

            this._weatherCancellable = new Gio.Cancellable();
            this._weatherGen++;
            this._refreshWeather(this._weatherGen).catch(e => logError(e));
        } else {
            // Unrelated settings changes rebuild the widget; only fetch when
            // the cached data is actually older than the refresh interval.
            const maxAgeMs = Math.max(60, minutes * 60) * 1000;
            const stale = weatherKeys.some(weatherKey => {
                const data = this._weatherCache.get(weatherKey);
                return !data || Date.now() - data.fetchedAt >= maxAgeMs;
            });

            if (stale)
                this._refreshWeather(this._weatherGen).catch(e => logError(e));
        }

        const gen = this._weatherGen;
        this._weatherTimeoutId = GLib.timeout_add_seconds(
            GLib.PRIORITY_DEFAULT,
            Math.max(60, minutes * 60),
            () => {
                this._refreshWeather(gen).catch(e => logError(e));
                return GLib.SOURCE_CONTINUE;
            });
    }

    async _refreshWeather(gen) {
        if (gen !== this._weatherGen || !this._soupSession || this._weatherInFlight)
            return;

        this._weatherInFlight = true;
        try {
            const entriesByKey = new Map();
            for (const entry of this._entries) {
                if (entry.weatherKey && !entriesByKey.has(entry.weatherKey))
                    entriesByKey.set(entry.weatherKey, entry);
            }
            await Promise.allSettled([...entriesByKey.values()]
                .map(entry => this._fetchWeather(entry, gen)));

            if (gen === this._weatherGen)
                this._updateWeatherLabels();
        } finally {
            if (gen === this._weatherGen)
                this._weatherInFlight = false;
        }
    }

    async _fetchWeather(entry, gen) {
        const weatherKey = entry.weatherKey;
        const query = weatherQueryFor(entry);
        if (!weatherKey || !query || gen !== this._weatherGen)
            return;

        const url = 'https://api.openweathermap.org/data/2.5/weather' +
            `?${query}` +
            `&appid=${encodeURIComponent(this._weatherKey)}` +
            `&units=${encodeURIComponent(this._weatherUnits)}`;

        const message = Soup.Message.new('GET', url);
        if (!message)
            return;

        try {
            const bytes = await this._soupSession.send_and_read_async(
                message, GLib.PRIORITY_DEFAULT, this._weatherCancellable);

            if (gen !== this._weatherGen)
                return;

            if (message.get_status() !== Soup.Status.OK) {
                this._logWeatherError(weatherKey,
                    `${message.get_reason_phrase()} (${message.get_status()})`);
                return;
            }

            const payload = JSON.parse(new TextDecoder().decode(bytes.get_data()));
            const weather = payload.weather?.[0];
            if (!weather)
                return;

            this._weatherCache.set(weatherKey, {
                iconName: weatherIconName(weather.icon),
                temp: Math.round(payload.main?.temp),
                desc: weather.description ?? '',
                fetchedAt: Date.now(),
            });
        } catch (e) {
            if (!e.matches?.(Gio.IOErrorEnum, Gio.IOErrorEnum.CANCELLED))
                this._logWeatherError(weatherKey, e.message);
        }
    }

    _logWeatherError(weatherKey, message) {
        // A wrong key would otherwise spam the journal on every refresh.
        if (this._weatherErrors.has(weatherKey))
            return;
        this._weatherErrors.add(weatherKey);
        log(`multi-timezone: weather request for ${weatherKey} failed: ${message}`);
    }

    _updateWeatherLabels() {
        for (const entry of this._entries) {
            if (!entry.weatherBox)
                continue;

            const data = entry.weatherKey
                ? this._weatherCache.get(entry.weatherKey)
                : null;
            if (!data) {
                entry.weatherBox.visible = false;
                continue;
            }

            entry.weatherBox.visible = true;
            if (data.iconName)
                entry.weatherIcon.icon_name = data.iconName;
            entry.weatherLabel.text = Number.isFinite(data.temp) ? `${data.temp}°` : '';
        }
    }

    _stopWeather() {
        this._clearWeatherTimer();
        if (this._weatherCancellable) {
            this._weatherCancellable.cancel();
            this._weatherCancellable = null;
        }
        this._weatherInFlight = false;
        this._weatherGen++;
    }

    _clearWeatherTimer() {
        if (this._weatherTimeoutId) {
            GLib.source_remove(this._weatherTimeoutId);
            this._weatherTimeoutId = 0;
        }
    }

    // -------------------------------------------------------------- cleanup

    _teardown() {
        this._clearTick();

        if (this._container) {
            if (this._isChrome) {
                Main.layoutManager.removeChrome(this._container);
                this._isChrome = false;
            } else if (this._container.get_parent()) {
                this._container.get_parent().remove_child(this._container);
            }
            this._container.destroy();
            this._container = null;
        }

        this._box = null;
        this._entries = [];
    }
}
