import { Component, Input } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import { progressStore } from "@core/progress-store";
import type { Language } from "@services/language.service";
import { catalog } from "./catalog";
import { trackers } from "./categories";
import { Gallery } from "./gallery";
import { iconFor } from "./illustrations";
import { plants } from "./plants";

@Component({
  imports: [TranslatePipe],
  selector: "guide-tracker",
  templateUrl: "./tracker.html",
  styleUrls: ["./compendium.scss", "./tracker.scss"],
})
export class Tracker extends Gallery {
  readonly iconFor = iconFor;
  readonly menu = false;
  position = 0;

  get detail() {
    return !!this.current;
  }

  get current() {
    return this.entries[this.position - 1];
  }

  get total() {
    return this.detail ? this.entries.length : this.visible.length;
  }

  get samples() {
    return this.visible.slice(
      this.page * this.pageSize,
      (this.page + 1) * this.pageSize,
    );
  }

  get sampleCount() {
    return this.samples.length;
  }

  get base() {
    return "#/compendium/" + this.item.id;
  }

  @Input() set route(hash: string) {
    const id = Number(hash.split("/")[3]);
    this.position =
      Number.isInteger(id) && id > 0 && id <= this.entries.length ? id : 0;
    if (this.detail) {
      const n = this.visible.indexOf(this.current);
      if (n >= 0) {
        this.page = Math.floor(n / this.pageSize);
        this.index = n % this.pageSize;
      }
    } else this.clampPage();
  }

  open(id: number) {
    location.hash = this.base + "/" + id;
  }

  resetPage() {
    this.page = 0;
    this.index = 0;
  }

  private clampPage() {
    this.page = Math.min(
      this.page,
      Math.max(0, Math.ceil(this.visible.length / this.pageSize) - 1),
    );
    this.index = Math.min(this.index, Math.max(0, this.sampleCount - 1));
  }

  @Input({ required: true }) lang!: Language;

  @Input({ required: true }) set category(value: (typeof trackers)[number]) {
    this.resetPage();
    this.position = 0;
    this.item = value;
    this.query = "";
    this.pending = false;
    this.unknownCount = 0;
    this.done.clear();
    this.error = false;
    try {
      const saved = JSON.parse(progressStore.getItem(this.key) ?? "null");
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

  get plants() {
    return plants;
  }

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
    this.clampPage();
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
      progressStore.setItem(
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
