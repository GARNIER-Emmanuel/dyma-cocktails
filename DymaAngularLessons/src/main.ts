import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/lessons/11-router/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
