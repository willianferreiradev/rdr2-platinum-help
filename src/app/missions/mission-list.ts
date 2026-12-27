import { Component } from "@angular/core";
import { MissionCard } from "./mission";
import { rows, difficultyLabels, filterMissions } from "./missions";
@Component({
  selector: "guide-missions",
  imports: [MissionCard],
  templateUrl: "./mission-list.html",
  styleUrl: "./mission-list.css",
})
export class MissionList {
  readonly levels = difficultyLabels;
  q = "";
  ch = "";
  level = "";
  state = "";
  recommended = false;
  sort = "";
  error = "";
  gold = new Set<string>();
  constructor() {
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
