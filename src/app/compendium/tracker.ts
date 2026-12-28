import { Component, Input } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import type { Language } from "@services/language.service";
import { catalog } from "./catalog";
import { trackers } from "./categories";
import { plants } from "./plants";

@Component({
  imports: [TranslatePipe],
  selector: "guide-tracker",
  templateUrl: "./tracker.html",
  styleUrl: "./tracker.scss",
})
export class Tracker {
  @Input({ required: true }) lang!: Language;

  @Input({ required: true }) set category(value: (typeof trackers)[number]) {
    this.item = value;
    this.query = "";
    this.pending = false;
    this.unknownCount = 0;
    this.done.clear();
    this.error = false;
    try {
      const saved = JSON.parse(localStorage.getItem(this.key) ?? "null");
      const names = this.isPlant ? saved : saved?.entries;
      if (Array.isArray(names))
        for (const row of this.entries)
          if (names.includes(row.en)) this.done.add(row.en);
      const legacy = typeof saved === "number" ? saved : saved?.unknownCount;
      if (
        !this.isPlant &&
        !this.cards &&
        Number.isInteger(legacy) &&
        legacy > 0 &&
        legacy <= value.goal
      )
        this.unknownCount = legacy;
    } catch {
      this.error = true;
    }
  }

  query = "";
  pending = false;
  unknownCount = 0;

  get entries() {
    return catalog[this.item.id];
  }

  get cards() {
    return this.item.id === "cards";
  }

  get count() {
    return this.done.size + this.unknownCount;
  }

  get progress() {
    if (!this.cards) return Math.min(this.count, this.item.goal);
    const totals = new Map<number, number>();
    for (const row of this.entries)
      if (row.series !== undefined && this.done.has(row.en))
        totals.set(row.series, (totals.get(row.series) ?? 0) + 1);
    return Math.max(0, ...totals.values());
  }

  get visible() {
    const normalize = (value: string) =>
      value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
    const term = normalize(this.query.trim());
    return this.entries.filter(
      (row) =>
        (!this.pending || !this.done.has(row.en)) &&
        (!term ||
          [row.pt, row.en, row.es].some((name) =>
            normalize(name).includes(term),
          )),
    );
  }

  item!: (typeof trackers)[number];
  readonly plants = plants;
  done = new Set<string>();

  error = false;

  get pt() {
    return this.lang === "pt";
  }

  get challenge() {
    return this.item.id === "herbalist";
  }

  get isPlant() {
    return this.challenge || this.item.id === "plants";
  }

  get key() {
    return "rdr-compendium-" + this.item.id + "-v1";
  }

  toggle(id: string) {
    if (this.done.has(id)) this.done.delete(id);
    else {
      this.done.add(id);
      if (this.unknownCount) this.unknownCount--;
    }
    this.save();
  }

  change(delta: number) {
    this.unknownCount = Math.max(
      0,
      Math.min(this.item.goal - this.done.size, this.unknownCount + delta),
    );
    this.save();
  }

  private save() {
    try {
      localStorage.setItem(
        this.key,
        JSON.stringify(
          this.isPlant
            ? [...this.done]
            : { entries: [...this.done], unknownCount: this.unknownCount },
        ),
      );
      this.error = false;
    } catch {
      this.error = true;
    }
  }
}
