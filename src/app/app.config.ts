import { provideServiceWorker } from "@angular/service-worker";
import { isDevMode } from "@angular/core";
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from "@angular/core";

export const appConfig: ApplicationConfig = {
  providers: [
    provideServiceWorker("ngsw-worker.js", {
      enabled:
        !isDevMode() &&
        !["localhost", "127.0.0.1", "[::1]"].includes(location.hostname),
    }),
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
  ],
};
