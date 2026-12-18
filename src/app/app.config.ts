import { ApplicationConfig } from '@angular/core';
import { provideTranslateService } from '@ngx-translate/core';
import { provideRouter, withInMemoryScrolling, withViewTransitions } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideTranslateService({
      fallbackLang: 'en',
      lang: 'en'
    }),
    provideRouter(
      routes,
      withInMemoryScrolling({
        // top/back positions are applied instantly in AppComponent: the router's own
        // scroll follows the page's smooth scrolling and gets cut off by view transitions
        scrollPositionRestoration: 'disabled',
        anchorScrolling: 'enabled'
      }),
      withViewTransitions()
    )
  ]
};
