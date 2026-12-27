import { recordView } from "./analytics";
import { Backup } from "./backup";
import { Compendium } from "./compendium";
import { Component } from "@angular/core";
import { MissionCard } from "./mission";
import { rows, difficultyLabels, filterMissions } from "./missions";
@Component({
  selector: "guide-app",
  imports: [MissionCard, Compendium, Backup],
  templateUrl: "./app.html",
})
export class App {
  readonly pixKey = "13226655-b0c3-4c48-a0ed-b458b031710d";
  copyStatus: "idle" | "done" | "manual" = "idle";
  async copyPix(field: HTMLInputElement) {
    try {
      await navigator.clipboard.writeText(this.pixKey);
      this.copyStatus = "done";
    } catch {
      field.focus();
      field.select();
      this.copyStatus = "manual";
    }
  }

  page = location.hash;

  navigate() {
    recordView();
    this.page = location.hash;
    if (this.page === "#/missoes")
      this.q = this.ch = this.level = this.state = this.sort = "";
    window.scrollTo(0, 0);
    requestAnimationFrame(() => this.updatePage(true));
  }
  ngAfterViewInit() {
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
  readonly levels = difficultyLabels;
  q = "";
  ch = "";
  level = "";
  state = "";
  sort = "";
  error = "";
  gold = new Set<string>();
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
    try {
      const ids: unknown = JSON.parse(
        localStorage.getItem("rdr-gold-v1") || "[]",
      );
      if (Array.isArray(ids))
        this.gold = new Set(
          rows.filter((m) => ids.includes(m.id)).map((m) => m.id),
        );
    } catch {
      this.error = "Não foi possível ler o progresso.";
    }
  }
  toggle(id: string) {
    this.error = "";
    if (this.gold.has(id)) this.gold.delete(id);
    else this.gold.add(id);
    try {
      localStorage.setItem("rdr-gold-v1", JSON.stringify([...this.gold]));
    } catch {
      this.error = "Não foi possível salvar neste navegador.";
    }
  }
  get visible() {
    return filterMissions(this, this.gold);
  }
}
