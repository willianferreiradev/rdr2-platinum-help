import { NgTemplateOutlet } from "@angular/common";
import { Component, Input } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import { progressStore } from "@core/progress-store";
import type { Language } from "@services/language.service";
import { PlacePhotos } from "./place-photos";
import { graves, homesteads } from "./places";

@Component({
  imports: [TranslatePipe, NgTemplateOutlet, PlacePhotos],
  selector: "guide-locations",
  templateUrl: "./locations.html",
  styleUrl: "./locations.scss",
})
export class Locations {
  @Input({ required: true }) lang!: Language;
  @Input({ required: true }) mode!: "graves" | "homesteads";

  get pt() {
    return this.lang === "pt";
  }

  get burial() {
    return this.mode === "graves";
  }

  get places() {
    return this.burial ? graves : homesteads;
  }

  get goal() {
    return this.burial ? 9 : 4;
  }

  get key() {
    return "rdr-" + this.mode + "-v1";
  }

  done = new Set<string>();
  pending = false;
  warning = false;

  ngOnChanges() {
    this.pending = false;
    this.warning = false;
    this.done.clear();
    try {
      const saved: unknown = JSON.parse(
        progressStore.getItem(this.key) ?? "[]",
      );
      if (!Array.isArray(saved)) throw new Error();
      for (const [name] of this.places)
        if (saved.includes(name)) this.done.add(name);
    } catch {
      this.warning = true;
    }
  }

  toggle(name: string) {
    if (this.done.has(name)) this.done.delete(name);
    else this.done.add(name);
    try {
      progressStore.setItem(this.key, JSON.stringify([...this.done]));
      this.warning = false;
    } catch {
      this.warning = true;
    }
  }
}
