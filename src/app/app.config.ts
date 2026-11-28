import { ApplicationConfig, inject, provideAppInitializer, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, RouteReuseStrategy } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { routes } from './app.routes';
import { SettingsService } from './services/settings.service';
import { BookmarksService } from './services/bookmarks.service';
import { NetworkService } from './services/network.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes),
    provideHttpClient(),
    // Завантаження збережених налаштувань, закладок і стану мережі до старту UI
    provideAppInitializer(async () => {
      await Promise.all([
        inject(SettingsService).load(),
        inject(BookmarksService).load(),
        inject(NetworkService).init(),
      ]);
    }),
  ],
};
