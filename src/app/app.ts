import { Component, inject } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import { Art } from "@app/art/art";
import { Login } from "@app/auth/login";
import { Backup } from "@app/backup/backup";
import { Bears } from "@app/bears/bears";
import { Camps } from "@app/camps/camps";
import { trackerFor } from "@app/compendium/categories";
import { Compendium } from "@app/compendium/compendium";
import { Tracker } from "@app/compendium/tracker";
import { Donations } from "@app/donations/donations";
import { Home } from "@app/home/home";
import { Pix } from "@app/home/pix";
import { Support } from "@app/home/support";
import { Honor } from "@app/honor/honor";
import { Locations } from "@app/locations/locations";
import { MissionList } from "@app/missions/mission-list";
import { Online } from "@app/online/online";
import { West } from "@app/west/west";
import { BackButton } from "@componentes/back-button";
import { recordView } from "@core/analytics";
import { viewVersion } from "@core/progress-store";
import { currentRoute } from "@core/routes";
import { LanguageService } from "@services/language.service";

@Component({
  selector: "guide-app",
  imports: [
    TranslatePipe,
    Login,
    Backup,
    Support,
    Online,
    Tracker,
    Bears,
    Donations,
    West,
    Art,
    Locations,
    Camps,
    Honor,
    BackButton,
    Home,
    Pix,
    Compendium,
    MissionList,
  ],
  styleUrl: "./app.scss",
  templateUrl: "./app.html",
})
export class App {
  version() {
    return viewVersion();
  }

  private readonly language = inject(LanguageService);

  readonly trackerFor = trackerFor;
  page = currentRoute();

  private markEntry(previous: boolean) {
    if (history.state?.guidePrevious === undefined) {
      history.replaceState({ ...history.state, guidePrevious: previous }, "");
    }
  }

  navigate() {
    this.markEntry(true);
    this.page = currentRoute();
    recordView();
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      this.updatePage(true);
    });
  }

  ngAfterViewInit() {
    this.markEntry(false);
    recordView();
    this.updatePage(false);
  }

  updatePage(focus: boolean) {
    const heading = document.querySelector<HTMLElement>("guide-app h1");
    if (!heading) return;
    document.title = heading.closest(".home")
      ? this.language.title
      : heading.textContent?.trim() + " · RDR2 Platinum Help";
    if (focus) heading.focus({ preventScroll: true });
  }

  get lang() {
    return this.language.current;
  }

  get preferenceError() {
    return this.language.error;
  }

  changeLanguage(value: string) {
    if (value !== "pt" && value !== "en" && value !== "es") return;
    this.language.change(value);
    requestAnimationFrame(() => this.updatePage(false));
  }
}
