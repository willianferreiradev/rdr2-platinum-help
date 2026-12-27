import { Checklist } from "./checklist";
import names from "./animals.json";
import { Component, Input } from "@angular/core";
@Component({
  imports: [Checklist],
  selector: "guide-compendium",
  templateUrl: "./compendium.html",
  styleUrl: "./compendium.css",
})
export class Compendium {
  // Guarma exceptions listed in the PowerPyx trophy roadmap.
  readonly guarma = new Set([93, 94, 95, 124, 132, 133, 134, 136]);
  readonly pageSize = 15;
  readonly pageCount = Math.ceil(names.length / this.pageSize);
  animals = false;
  detail = false;
  expanded = false;
  warning = false;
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
      localStorage.setItem("rdr-fauna-v1", JSON.stringify([...this.marks]));
      this.warning = false;
    } catch {
      this.warning = true;
    }
  }
  switchView() {
    this.expanded = !this.expanded;
    try {
      localStorage.setItem("rdr-expanded", String(this.expanded));
    } catch {
      this.warning = true;
    }
  }

  index = 0;
  @Input() lang: "pt" | "en" = "pt";
  constructor() {
    try {
      this.expanded = localStorage.getItem("rdr-expanded") === "true";
      this.marks = new Set(
        JSON.parse(localStorage.getItem("rdr-fauna-v1") || "[]"),
      );
    } catch {
      this.warning = true;
    }
  }
  get english() {
    return this.lang === "en";
  }
  readonly categoriesEn = [
    "Equipment",
    "Fish",
    "Gangs",
    "Plants",
    "Horses",
    "Weapons",
  ];

  page = 0;
  get samples() {
    return names.slice(
      this.page * this.pageSize,
      this.page * this.pageSize + this.pageSize,
    );
  }
  open(id: number) {
    location.hash = "#/compendium/animals/" + id;
  }
  turn(delta: number) {
    this.page = (this.page + delta + this.pageCount) % this.pageCount;
    this.index = 0;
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
  readonly upcoming = [
    "Equipamentos",
    "Peixes",
    "Gangues",
    "Plantas",
    "Cavalos",
    "Armas",
  ];
  move(e: KeyboardEvent) {
    if (e.target instanceof HTMLInputElement) return;
    const grid = e.currentTarget as HTMLElement;
    const cols = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    const delta: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -cols,
      ArrowDown: cols,
    };
    if (!delta[e.key]) return;
    e.preventDefault();
    const buttons = Array.from(grid.querySelectorAll("button"));
    const origin = buttons.indexOf(e.target as HTMLButtonElement);
    if (origin >= 0) buttons[origin + delta[e.key]]?.focus();
  }
}
