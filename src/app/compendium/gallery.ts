import { Directive } from "@angular/core";

@Directive()
export abstract class Gallery {
  readonly pageSize = 15;
  page = 0;
  index = 0;
  expanded = false;
  warning = false;

  abstract get total(): number;
  abstract get detail(): boolean;
  abstract get menu(): boolean;
  abstract get position(): number;
  abstract get sampleCount(): number;
  abstract open(id: number): void;
  get pageCount() {
    return Math.max(1, Math.ceil(this.total / this.pageSize));
  }

  constructor() {
    try {
      this.expanded = localStorage.getItem("rdr-expanded") === "true";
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

  turn(delta: number) {
    this.page = (this.page + delta + this.pageCount) % this.pageCount;
    this.index = 0;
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
    if (this.menu) {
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
        ((this.position - 1 + direction + this.total) % this.total) + 1,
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
    const last = this.sampleCount - 1;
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
