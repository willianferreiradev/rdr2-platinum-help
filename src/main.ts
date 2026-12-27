import { bootstrapApplication } from "@angular/platform-browser";
import { SwUpdate } from "@angular/service-worker";
import { appConfig } from "./app/app.config";
import { App } from "./app/app";

bootstrapApplication(App, appConfig)
  .then((app) => {
    const updates = app.injector.get(SwUpdate);
    if (!updates.isEnabled) return;
    updates.versionUpdates.subscribe((event) => {
      if (event.type === "VERSION_READY") location.reload();
    });
    function check() {
      if (document.visibilityState === "visible" && navigator.onLine) {
        updates
          .checkForUpdate()
          .catch((error) => console.warn("Update check failed", error));
      }
    }
    document.addEventListener("visibilitychange", check);
    window.addEventListener("online", check);
    navigator.serviceWorker.ready.then(check);
  })
  .catch((err) => console.error(err));
