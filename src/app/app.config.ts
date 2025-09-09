import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners, provideZoneChangeDetection, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { InMemoryWebApiModule } from 'angular-in-memory-web-api';

import { routes } from './app.routes';
import { httpInterceptor } from './interceptor/http.interceptor';
import { cachingInterceptor } from './interceptor/caching.interceptor';
import { OPLInMemoryDbService } from './services/opl-inmemorydb.service';


export const APP_CONFIG: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([httpInterceptor])
    ),
    importProvidersFrom(InMemoryWebApiModule.forRoot(OPLInMemoryDbService, {delay: 200}))
  ]
};