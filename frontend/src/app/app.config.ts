import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';

// Formata moeda e datas no padrão brasileiro (R$ 1.234,56 e 05/11/2025)
registerLocaleData(localePt);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(), // habilita o HttpClient usado pelo serviço
    { provide: LOCALE_ID, useValue: 'pt-BR' },
  ],
};
