import { Component, inject, ViewChild } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import { Art } from "@app/art/art";
import { Bears } from "@app/bears/bears";
import { Camps } from "@app/camps/camps";
import { trackerFor } from "@app/compendium/categories";
import { Compendium } from "@app/compendium/compendium";
import { Tracker } from "@app/compendium/tracker";
import { Donations } from "@app/donations/donations";
import { Home } from "@app/home/home";
import { Honor } from "@app/honor/honor";
import { Locations } from "@app/locations/locations";
import { MissionList } from "@app/missions/mission-list";
import { West } from "@app/west/west";
import { BackButton } from "@componentes/back-button";
import { pagePath, recordView } from "@core/analytics";
import { currentRoute } from "@core/routes";
import { Language, LanguageService } from "@services/language.service";

@Component({
  selector: "guide-app",
  imports: [
    TranslatePipe,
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
    Compendium,
    MissionList,
  ],
  styleUrl: "./app.scss",
  templateUrl: "./app.html",
})
export class App {
  private readonly language = inject(LanguageService);
  @ViewChild(Home) private home?: Home;
  readonly trackerFor = trackerFor;
  page = currentRoute();

  private markEntry(previous: boolean) {
    if (history.state?.guidePrevious === undefined) {
      history.replaceState({ ...history.state, guidePrevious: previous }, "");
    }
  }

  navigate() {
    const previous = pagePath(this.page);
    const fromGuide = previous !== null && previous !== "/";
    this.markEntry(true);
    this.page = currentRoute();
    recordView();
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      this.updatePage(true);
      if (fromGuide && (!this.page || this.page === "#/")) this.home?.invite();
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

  changeLanguage(value: Language) {
    this.language.change(value);
    requestAnimationFrame(() => this.updatePage(false));
  }
}
