import { Backup } from "./backup";
import { Compendium } from "./compendium";
import { Component } from "@angular/core";
import { MissionCard } from "./mission";
import { rows, norm } from "./missions";
@Component({
  selector: "guide-app",
  imports: [MissionCard, Compendium, Backup],
  templateUrl: "./app.html",
})
export class App {
  readonly pixKey: string = "";
  copied = false;
  async copyPix() {
    try {
      await navigator.clipboard.writeText(this.pixKey);
      this.copied = true;
    } catch {
      this.copied = false;
    }
  }
  page = location.hash;

  navigate() {
    this.page = location.hash;
    if (this.page === "#/missoes")
      this.q = this.ch = this.level = this.state = this.sort = "";
    window.scrollTo(0, 0);
  }
  q = "";
  ch = "";
  level = "";
  state = "";
  sort = "";
  error = "";
  gold = new Set<string>();
  lang: "pt" | "en" = "pt";
  changeLanguage(value: string) {
    this.lang = value === "en" ? "en" : "pt";
    try {
      localStorage.setItem("rdr-compendium-lang", this.lang);
    } catch {}
  }
  constructor() {
    try {
      if (localStorage.getItem("rdr-compendium-lang") === "en")
        this.lang = "en";
    } catch {}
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
    if (this.gold.has(id)) this.gold.delete(id);
    else this.gold.add(id);
    try {
      localStorage.setItem("rdr-gold-v1", JSON.stringify([...this.gold]));
    } catch {
      this.error = "Não foi possível salvar neste navegador.";
    }
  }
  get visible() {
    let r = rows.filter(
      (m) =>
        (!this.ch || m.ch === Number(this.ch)) &&
        (!this.level || m.level === this.level) &&
        (!this.state || this.gold.has(m.id) === (this.state === "Ouro")) &&
        norm(m.pt + " " + m.en).includes(norm(this.q.trim())),
    );
    return this.sort
      ? r
      : r.sort((a, b) => a.ch - b.ch || Number(a.id) - Number(b.id));
  }
}
