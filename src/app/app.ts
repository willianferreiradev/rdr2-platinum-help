import { Component, ViewChild } from "@angular/core";
import { BackButton } from "./shared/back-button";
import { currentRoute } from "./core/routes";
import { recordView } from "./core/analytics";
import { Home } from "./home/home";
import { Compendium } from "./compendium/compendium";
import { MissionList } from "./missions/mission-list";

@Component({
  selector: "guide-app",
  imports: [BackButton, Home, Compendium, MissionList],
  templateUrl: "./app.html",
})
export class App {
  @ViewChild(Home) private home?: Home;
  page = currentRoute();

  private markEntry(previous: boolean) {
    if (history.state?.guidePrevious === undefined) {
      history.replaceState({ ...history.state, guidePrevious: previous }, "");
    }
  }
  navigate() {
    const fromGuide =
      this.page === "#/missions" || this.page.startsWith("#/compendium");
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
