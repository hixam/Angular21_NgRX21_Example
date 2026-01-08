import { ApplicationConfig, provideBrowserGlobalErrorListeners, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { counterReducer } from './store/counter.reducer';
import { userReducer } from './store/users/user.reducer';
import { UserEffects } from './store/users/user.effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideStore({ count: counterReducer, user: userReducer }),
    provideEffects([UserEffects]),
    provideStoreDevtools({ 
      maxAge: 25, // Mantener últimas 25 acciones
      logOnly: !isDevMode(), // Solo logging en producción
      autoPause: true, // Pausar en cambios de pestaña
      trace: false, // Traza de stack para acciones
      traceLimit: 75, // Límite de traza
      connectInZone: true // Conectar con Zone.js
     })
]
};
