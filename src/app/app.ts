import { Tracker } from "./compendium/tracker";
import { trackerFor } from "./compendium/categories";
import { Component, ViewChild } from "@angular/core";
import { BackButton } from "./shared/back-button";
import { currentRoute } from "./core/routes";
import { pagePath, recordView } from "./core/analytics";
import { Locations } from "./locations/locations";
import { Art } from "./art/art";
import { West } from "./west/west";
import { Donations } from "./donations/donations";
import { Bears } from "./bears/bears";
import { Camps } from "./camps/camps";
import { Honor } from "./honor/honor";
import { Home } from "./home/home";
import { Compendium } from "./compendium/compendium";
import { MissionList } from "./missions/mission-list";

@Component({
  selector: "guide-app",
  imports: [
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
  styleUrl: "./app.css",
  templateUrl: "./app.html",
})
export class App {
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
      ? this.lang === "pt"
        ? "RDR2 Platinum Help | Guia de platina de Red Dead Redemption 2"
        : "RDR2 Platinum Help | Red Dead Redemption 2 Platinum Guide"
      : heading.textContent?.trim() + " · RDR2 Platinum Help";
    if (focus) heading.focus({ preventScroll: true });
  }
  lang: "pt" | "en" = "pt";
  preferenceError = false;
  changeLanguage(value: string) {
    this.preferenceError = false;
    requestAnimationFrame(() => this.updatePage(false));
    this.lang = value === "en" ? "en" : "pt";
    try {
      localStorage.setItem("rdr-compendium-lang", this.lang);
    } catch {
      this.preferenceError = true;
    }
  }
  constructor() {
    try {
      if (localStorage.getItem("rdr-compendium-lang") === "en")
        this.lang = "en";
    } catch {
      this.preferenceError = true;
    }
  }
}
