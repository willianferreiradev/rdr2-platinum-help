import { Component } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import { progressStore } from "@core/progress-store";
import { MissionCard } from "./mission";
import { difficultyLabels, filterMissions, rows } from "./missions";

@Component({
  selector: "guide-missions",
  imports: [TranslatePipe, MissionCard],
  templateUrl: "./mission-list.html",
  styleUrl: "./mission-list.scss",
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
        progressStore.getItem("rdr-gold-v1") || "[]",
      );
      if (Array.isArray(ids))
        this.gold = new Set(
          rows.filter((m) => ids.includes(m.id)).map((m) => m.id),
        );
    } catch {
      this.error = "missions.readError";
    }
  }

  toggle(id: string) {
    this.error = "";
    if (this.gold.has(id)) this.gold.delete(id);
    else this.gold.add(id);
    try {
      progressStore.setItem("rdr-gold-v1", JSON.stringify([...this.gold]));
    } catch {
      this.error = "missions.writeError";
    }
  }

  get visible() {
    return filterMissions(this, this.gold);
  }
}
