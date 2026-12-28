import { Component, Input } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import type { Language } from "@services/language.service";
import names from "./animals.json";
import { categories } from "./categories";
import { Checklist } from "./checklist";

@Component({
  imports: [TranslatePipe, Checklist],
  selector: "guide-compendium",
  templateUrl: "./compendium.html",
  styleUrl: "./compendium.scss",
})
export class Compendium {
  readonly categories = categories;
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
  @Input() lang: Language = "pt";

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
    return this.lang !== "pt";
  }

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

  move(e: KeyboardEvent, screen: HTMLElement) {
    if (
      e.defaultPrevented ||
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)
    )
      return;
    const target = e.target;
    if (
      target instanceof HTMLElement &&
      (target.isContentEditable ||
        target.closest("input,select,textarea,[role=dialog]") ||
        (target !== document.body && !screen.contains(target)))
    )
      return;

    const horizontal = e.key === "ArrowRight" || e.key === "ArrowLeft";
    const direction = e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1;
    if (!this.animals) {
      e.preventDefault();
      const menu = screen.querySelector<HTMLElement>(".categories");
      if (!menu) return;
      const links = Array.from(menu.querySelectorAll("a"));
      const current = links.indexOf(target as HTMLAnchorElement);
      const columns =
        getComputedStyle(menu).gridTemplateColumns.split(" ").length;
      const next =
        current < 0 ? 0 : current + direction * (horizontal ? 1 : columns);
      links[next]?.focus();
      return;
    }
    if (this.detail) {
      if (!horizontal) return;
      e.preventDefault();
      this.open(
        ((this.current.id - 1 + direction + names.length) % names.length) + 1,
      );
      return;
    }
    const grid = screen.querySelector<HTMLElement>(".gallery");
    if (!grid) return;
    e.preventDefault();
    const buttons = Array.from(grid.querySelectorAll("button"));
    const origin = buttons.indexOf(target as HTMLButtonElement);
    if (origin < 0) {
      buttons[this.index]?.focus();
      return;
    }
    const columns =
      getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    const next = origin + direction * (horizontal ? 1 : columns);
    if (buttons[next]) {
      buttons[next].focus();
      return;
    }
    this.turn(direction);
    const last = this.samples.length - 1;
    const column = origin % columns;
    const rowStart = direction > 0 ? 0 : Math.floor(last / columns) * columns;
    this.index = horizontal
      ? direction > 0
        ? 0
        : last
      : Math.min(rowStart + column, last);
    this.pendingGrid = grid;
  }

  private pendingGrid?: HTMLElement;

  ngAfterViewChecked() {
    const grid = this.pendingGrid;
    if (!grid) return;
    this.pendingGrid = undefined;
    grid.querySelectorAll("button")[this.index]?.focus();
  }
}
