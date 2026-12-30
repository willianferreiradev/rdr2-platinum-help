import { Component, Input } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import { progressStore } from "@core/progress-store";
import type { Language } from "@services/language.service";
import names from "./animals.json";
import { categories } from "./categories";
import { Checklist } from "./checklist";
import { Gallery } from "./gallery";

@Component({
  imports: [TranslatePipe, Checklist],
  selector: "guide-compendium",
  templateUrl: "./compendium.html",
  styleUrl: "./compendium.scss",
})
export class Compendium extends Gallery {
  readonly categories = categories;
  // Guarma exceptions listed in the PowerPyx trophy roadmap.
  readonly guarma = new Set([93, 94, 95, 124, 132, 133, 134, 136]);
  readonly total = names.length;

  get menu() {
    return !this.animals;
  }

  get position() {
    return this.current.id;
  }

  get sampleCount() {
    return this.samples.length;
  }

  animals = false;
  detail = false;

  marks = new Set<string>();

  @Input() set route(hash: string) {
    this.animals = hash.startsWith("#/compendium/animals");
    const id = Number(hash.split("/")[3]);
    this.detail =
      this.animals && Number.isInteger(id) && id > 0 && id <= names.length;
    if (this.detail) {
      this.page = Math.floor((id - 1) / this.pageSize);
      this.index = (id - 1) % this.pageSize;
    }
  }

  get current() {
    return this.samples[this.index];
  }

  percent(row: (typeof names)[number]) {
    return Math.round(
      (100 *
        row.actions.filter((action) => this.marks.has(row.id + "-" + action))
          .length) /
        row.actions.length,
    );
  }

  toggle(key: string) {
    if (this.marks.has(key)) this.marks.delete(key);
    else this.marks.add(key);
    try {
      progressStore.setItem("rdr-fauna-v1", JSON.stringify([...this.marks]));
      this.warning = false;
    } catch {
      this.warning = true;
    }
  }

  @Input() lang: Language = "pt";

  constructor() {
    super();
    try {
      this.marks = new Set(
        JSON.parse(progressStore.getItem("rdr-fauna-v1") || "[]"),
      );
    } catch {
      this.warning = true;
    }
  }

  get english() {
    return this.lang !== "pt";
  }

  get samples() {
    return names.slice(
      this.page * this.pageSize,
      this.page * this.pageSize + this.pageSize,
    );
  }

  open(id: number) {
    location.hash = "#/compendium/animals/" + id;
  }

  // Source sheets: https://imgur.com/a/OrDaHTj. Final page uses matching species.
  portrait(i: number) {
    const id =
      this.page === this.pageCount - 1
        ? [13, 13, 10, 11, 30, 34, 62, 60, 79, 90, 106, 113, 159][i] - 1
        : this.page * this.pageSize + i;
    const x = 249 + 351 * (id % 5),
      y = 267 + 242 * Math.floor((id % this.pageSize) / 5);
    return {
      url:
        'url("fauna/' +
        String(Math.floor(id / this.pageSize) + 1).padStart(2, "0") +
        '.jpg")',
      pos: ((x - 143) / 1628) * 100 + "% " + ((y - 95) / 888) * 100 + "%",
    };
  }
}
