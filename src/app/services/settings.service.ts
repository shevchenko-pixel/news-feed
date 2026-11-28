import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

const KEY_API = 'settings.apiKey';
const KEY_COUNTRY = 'settings.country';

/** Налаштування користувача. API-ключ зберігається на пристрої, а не в репозиторії. */
@Injectable({ providedIn: 'root' })
export class SettingsService {
  readonly apiKey = signal('');
  readonly country = signal('us');

  async load(): Promise<void> {
    const [key, country] = await Promise.all([
      Preferences.get({ key: KEY_API }),
      Preferences.get({ key: KEY_COUNTRY }),
    ]);
    this.apiKey.set(key.value ?? '');
    this.country.set(country.value ?? 'us');
  }

  async save(apiKey: string, country: string): Promise<void> {
    const trimmed = apiKey.trim();
    await Preferences.set({ key: KEY_API, value: trimmed });
    await Preferences.set({ key: KEY_COUNTRY, value: country });
    this.apiKey.set(trimmed);
    this.country.set(country);
  }
}
