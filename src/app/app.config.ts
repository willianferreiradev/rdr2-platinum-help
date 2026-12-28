import {
  ApplicationConfig,
  isDevMode,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from "@angular/core";
import { provideServiceWorker } from "@angular/service-worker";

import { provideTranslateService } from "@ngx-translate/core";

export const appConfig: ApplicationConfig = {
  providers: [
    provideTranslateService(),
    provideServiceWorker("ngsw-worker.js", {
      enabled:
        !isDevMode() &&
        !["localhost", "127.0.0.1", "[::1]"].includes(location.hostname),
    }),
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
  ],
};
