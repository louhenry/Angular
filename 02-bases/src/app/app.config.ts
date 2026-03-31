import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    
    // Esto es para desplegarlo en una pagina para deploy y no pierda las rutas (tipo netlify o githubpages)
    // Como nota, comunmente las rutas son carpetas dentro del root/www, entonces no las encuentra
    {
    provide: LocationStrategy,
    useClass: HashLocationStrategy,
    }
  ]
};
