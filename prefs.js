'use strict';

import {ExtensionPreferences} from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

import {createZonesPage, createWeatherPage, createAppearancePage} from './prefs-ui.js';

export default class MultiTimezonePreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();

        window.set_default_size(780, 760);
        window.search_enabled = true;

        window.add(createZonesPage(settings));
        window.add(createWeatherPage(settings));
        window.add(createAppearancePage(settings));

        // Keep the settings object alive for the lifetime of the window.
        this._settings = settings;
    }
}
