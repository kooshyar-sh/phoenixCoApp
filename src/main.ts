// <reference types="@angular/localize" />

// import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

// import { AppModule } from './app/app.module';
// import { register as registerSwiperElements } from 'swiper/element/bundle';

// registerSwiperElements()

// platformBrowserDynamic().bootstrapModule(AppModule)
//   .catch(err => console.error(err));



import { enableProdMode, importProvidersFrom } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { register as registerSwiperElements } from 'swiper/element/bundle';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

registerSwiperElements()

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    importProvidersFrom(HttpClientModule, NgbModule)
  ]
}).catch(err => console.error(err));
