'use strict';

import Adw from 'gi://Adw';
import Gdk from 'gi://Gdk';
import Gio from 'gi://Gio';
import GLib from 'gi://GLib';
import Gtk from 'gi://Gtk';

export const CORNERS = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];

export function cityFromZoneId(zoneId) {
    return zoneId.split('/').pop().replaceAll('_', ' ');
}

export function parseZoneEntry(entry) {
    const text = entry.trim();
    if (!text)
        return null;

    const separator = text.lastIndexOf('|');
    let zoneId = text;
    let label = '';
    if (separator > 0) {
        zoneId = text.slice(0, separator).trim();
        label = text.slice(separator + 1).trim();
    }
    if (!zoneId)
        return null;

    if (!GLib.TimeZone.new_identifier(zoneId))
        return null;

    return {zoneId, label};
}

/** Every timezone known by the system, taken from the zoneinfo tables. */
export function listTimezones() {
    const zones = new Set();

    for (const path of ['/usr/share/zoneinfo/zone1970.tab',
                        '/usr/share/zoneinfo/zone.tab']) {
        try {
            const [ok, bytes] = GLib.file_get_contents(path);
            if (!ok)
                continue;

            const text = new TextDecoder().decode(bytes);
            for (const line of text.split('\n')) {
                if (!line || line.startsWith('#'))
                    continue;
                const fields = line.split('\t');
                if (fields.length >= 3)
                    zones.add(fields[2].trim());
            }
        } catch {
            // Ignore missing or unreadable tables.
        }
    }

    zones.delete('');
    zones.add('UTC');
    return [...zones].sort();
}

export function createSwitchRow(settings, key, title, subtitle = null) {
    const row = new Adw.SwitchRow({title});
    if (subtitle)
        row.subtitle = subtitle;
    settings.bind(key, row, 'active', Gio.SettingsBindFlags.DEFAULT);
    return row;
}

export function createSpinRow(settings, key, title, lower, upper, step) {
    const row = Adw.SpinRow.new_with_range(lower, upper, step);
    row.title = title;
    row.value = settings.get_int(key);

    let syncing = false;
    row.connect('notify::value', () => {
        if (syncing)
            return;
        settings.set_int(key, Math.round(row.value));
    });
    settings.connect(`changed::${key}`, () => {
        syncing = true;
        row.value = settings.get_int(key);
        syncing = false;
    });

    return row;
}

export function createColorRow(settings, key, title) {
    const row = new Adw.ActionRow({title});

    const button = new Gtk.ColorDialogButton({
        dialog: new Gtk.ColorDialog({with_alpha: false}),
        valign: Gtk.Align.CENTER,
    });

    const rgba = new Gdk.RGBA();
    if (!rgba.parse(settings.get_string(key)))
        rgba.parse('#ffffff');
    button.set_rgba(rgba);

    button.connect('notify::rgba', () => {
        settings.set_string(key, button.get_rgba().to_string());
    });

    row.add_suffix(button);
    return row;
}

export function createOpacityRow(settings) {
    const row = new Adw.ActionRow({
        title: '背景不透明度',
        subtitle: '0 表示完全透明',
    });

    const scale = new Gtk.Scale({
        orientation: Gtk.Orientation.HORIZONTAL,
        adjustment: new Gtk.Adjustment({
            lower: 0,
            upper: 100,
            step_increment: 1,
            page_increment: 10,
        }),
        draw_value: true,
        digits: 0,
        width_request: 220,
        valign: Gtk.Align.CENTER,
    });
    scale.set_value(Math.round(settings.get_double('background-opacity') * 100));
    scale.connect('value-changed', () => {
        settings.set_double('background-opacity', scale.get_value() / 100);
    });

    row.add_suffix(scale);
    return row;
}

export function createZonesPage(settings) {
    const page = new Adw.PreferencesPage({
        title: '时区',
        icon_name: 'preferences-system-time-symbolic',
    });

    const group = new Adw.PreferencesGroup({
        title: '显示的时区',
        description: '每一行是一个时区，可以给它起一个显示名称。',
    });
    page.add(group);

    const allZones = listTimezones();
    const rows = [];
    let saveTimeout = 0;

    const updateDeleteButtons = () => {
        const sensitive = rows.length > 1;
        for (const item of rows)
            item.deleteButton.sensitive = sensitive;
    };

    const saveNow = () => {
        if (saveTimeout) {
            GLib.source_remove(saveTimeout);
            saveTimeout = 0;
        }
        const zones = rows.map(({zone, label}) => label ? `${zone}|${label}` : zone);
        settings.set_strv('zones', zones);
    };

    // Avoid rebuilding the clock on every keystroke.
    const saveLater = () => {
        if (saveTimeout)
            GLib.source_remove(saveTimeout);
        saveTimeout = GLib.timeout_add(GLib.PRIORITY_DEFAULT, 400, () => {
            saveTimeout = 0;
            saveNow();
            return GLib.SOURCE_REMOVE;
        });
    };

    const addRow = (zoneId, label) => {
        const row = new Adw.ActionRow({activatable: false});

        const dropdown = new Gtk.DropDown({
            model: Gtk.StringList.new(allZones),
            selected: Math.max(0, allZones.indexOf(zoneId)),
            enable_search: true,
            expression: Gtk.PropertyExpression.new(Gtk.StringObject.$gtype, null, 'string'),
            valign: Gtk.Align.CENTER,
            width_request: 240,
        });

        const entry = new Gtk.Entry({
            text: label,
            placeholder_text: '显示名称',
            width_chars: 9,
            valign: Gtk.Align.CENTER,
        });

        const deleteButton = new Gtk.Button({
            icon_name: 'user-trash-symbolic',
            valign: Gtk.Align.CENTER,
            has_frame: false,
            tooltip_text: '删除这个时区',
        });
        deleteButton.add_css_class('destructive-action');

        const item = {zone: zoneId, label, row, deleteButton};
        rows.push(item);

        const refreshTitle = () => {
            row.title = item.label || cityFromZoneId(item.zone);
            row.subtitle = item.zone;
        };
        refreshTitle();

        dropdown.connect('notify::selected', () => {
            const zone = allZones[dropdown.selected];
            if (!zone || zone === item.zone)
                return;
            item.zone = zone;
            refreshTitle();
            saveLater();
        });

        entry.connect('changed', () => {
            item.label = entry.text.trim();
            refreshTitle();
            saveLater();
        });

        deleteButton.connect('clicked', () => {
            if (rows.length <= 1)
                return;
            rows.splice(rows.indexOf(item), 1);
            group.remove(row);
            saveNow();
            updateDeleteButtons();
        });

        row.add_suffix(dropdown);
        row.add_suffix(entry);
        row.add_suffix(deleteButton);
        group.add(row);

        return item;
    };

    for (const entry of settings.get_strv('zones')) {
        const parsed = parseZoneEntry(entry);
        if (parsed)
            addRow(parsed.zoneId, parsed.label);
    }

    if (rows.length === 0)
        addRow('UTC', '');

    const addButton = new Gtk.Button({
        label: '添加时区',
        halign: Gtk.Align.CENTER,
        margin_top: 6,
        margin_bottom: 6,
    });
    addButton.connect('clicked', () => {
        const zone = allZones.includes('UTC') ? 'UTC' : allZones[0];
        addRow(zone, '');
        saveNow();
        updateDeleteButtons();
    });
    group.add(addButton);

    updateDeleteButtons();
    return page;
}

export function createWeatherPage(settings) {
    const page = new Adw.PreferencesPage({
        title: '天气',
        icon_name: 'weather-few-clouds-symbolic',
    });

    const apiGroup = new Adw.PreferencesGroup({
        title: 'OpenWeatherMap',
        description: '在 openweathermap.org 注册并创建免费 API Key。' +
            '留空则不请求天气，也不会显示天气图标。',
    });

    const keyRow = new Adw.PasswordEntryRow({
        title: 'API Key',
    });
    keyRow.text = settings.get_string('weather-api-key');

    let saveTimeout = 0;
    keyRow.connect('notify::text', () => {
        if (saveTimeout)
            GLib.source_remove(saveTimeout);
        saveTimeout = GLib.timeout_add(GLib.PRIORITY_DEFAULT, 600, () => {
            saveTimeout = 0;
            settings.set_string('weather-api-key', keyRow.text.trim());
            updateStatus();
            return GLib.SOURCE_REMOVE;
        });
    });

    settings.connect('changed::weather-api-key', () => {
        const key = settings.get_string('weather-api-key');
        if (keyRow.text !== key)
            keyRow.text = key;
    });

    apiGroup.add(keyRow);

    const statusRow = new Adw.ActionRow({title: '状态'});
    const statusLabel = new Gtk.Label({valign: Gtk.Align.CENTER});
    statusLabel.add_css_class('dim-label');
    statusRow.add_suffix(statusLabel);
    apiGroup.add(statusRow);

    function updateStatus() {
        if (!keyRow.text.trim())
            statusLabel.label = '未设置 API Key，天气已关闭';
        else if (!settings.get_boolean('show-weather'))
            statusLabel.label = '已设置 API Key，但天气显示已关闭';
        else
            statusLabel.label = '天气已启用';
    }
    updateStatus();
    settings.connect('changed::show-weather', updateStatus);

    page.add(apiGroup);

    const displayGroup = new Adw.PreferencesGroup({title: '显示'});
    displayGroup.add(createSwitchRow(settings, 'show-weather', '显示天气',
        '关闭后即使设置了 API Key 也不请求天气'));
    displayGroup.add(createSpinRow(settings, 'weather-interval-minutes',
        '刷新间隔（分钟）', 1, 720, 1));

    const unitRow = new Adw.ComboRow({
        title: '温度单位',
        subtitle: 'OpenWeatherMap 请求中使用的单位',
    });
    unitRow.model = Gtk.StringList.new(['摄氏度（°C）', '华氏度（°F）']);
    unitRow.selected = settings.get_string('weather-units') === 'imperial' ? 1 : 0;
    unitRow.connect('notify::selected', () => {
        settings.set_string('weather-units', unitRow.selected === 1 ? 'imperial' : 'metric');
    });
    settings.connect('changed::weather-units', () => {
        unitRow.selected = settings.get_string('weather-units') === 'imperial' ? 1 : 0;
    });
    displayGroup.add(unitRow);
    page.add(displayGroup);

    return page;
}

export function createAppearancePage(settings) {
    const page = new Adw.PreferencesPage({
        title: '外观',
        icon_name: 'preferences-desktop-theme-symbolic',
    });

    // ---- position ----------------------------------------------------
    const positionGroup = new Adw.PreferencesGroup({title: '位置'});

    const cornerRow = new Adw.ComboRow({
        title: '屏幕角',
        subtitle: '时钟固定在主显示器的这个角',
    });
    cornerRow.model = Gtk.StringList.new(['左上', '右上', '左下', '右下']);
    cornerRow.selected = Math.max(0, CORNERS.indexOf(settings.get_string('corner')));
    cornerRow.connect('notify::selected', () => {
        const corner = CORNERS[cornerRow.selected];
        if (corner)
            settings.set_string('corner', corner);
    });
    settings.connect('changed::corner', () => {
        cornerRow.selected = Math.max(0, CORNERS.indexOf(settings.get_string('corner')));
    });
    positionGroup.add(cornerRow);

    positionGroup.add(createSpinRow(settings, 'margin-x', '水平边距（像素）', 0, 4000, 1));
    positionGroup.add(createSpinRow(settings, 'margin-y', '垂直边距（像素）', 0, 4000, 1));
    positionGroup.add(createSwitchRow(settings, 'on-top', '显示在窗口之上',
        '关闭时只在桌面（壁纸）上显示'));
    page.add(positionGroup);

    // ---- typography --------------------------------------------------
    const fontGroup = new Adw.PreferencesGroup({title: '字体与颜色'});
    fontGroup.add(createSpinRow(settings, 'time-font-size', '时间字号', 8, 160, 1));
    fontGroup.add(createSpinRow(settings, 'city-font-size', '城市字号', 8, 60, 1));
    fontGroup.add(createColorRow(settings, 'text-color', '时间颜色'));
    fontGroup.add(createColorRow(settings, 'dim-color', '城市／日期颜色'));
    page.add(fontGroup);

    // ---- content -----------------------------------------------------
    const contentGroup = new Adw.PreferencesGroup({title: '显示内容'});
    contentGroup.add(createSwitchRow(settings, 'show-city', '显示城市名称'));
    contentGroup.add(createSwitchRow(settings, 'show-offset', '显示 UTC 偏移'));
    contentGroup.add(createSwitchRow(settings, 'show-date', '显示日期'));
    contentGroup.add(createSwitchRow(settings, 'show-seconds', '显示秒'));
    contentGroup.add(createSwitchRow(settings, 'use-24h', '24 小时制'));
    page.add(contentGroup);

    // ---- background --------------------------------------------------
    const backgroundGroup = new Adw.PreferencesGroup({title: '背景'});
    backgroundGroup.add(createSwitchRow(settings, 'show-background', '显示半透明背景'));
    backgroundGroup.add(createOpacityRow(settings));
    page.add(backgroundGroup);

    return page;
}
