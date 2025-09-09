import { bootstrapApplication, platformBrowser } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';
import { APP_CONFIG } from './app/app.config';

// import { AppModule } from './app/app-module';

bootstrapApplication(AppComponent, APP_CONFIG)
  .catch((err) => console.error(err));

// platformBrowser().bootstrapModule(AppModule);