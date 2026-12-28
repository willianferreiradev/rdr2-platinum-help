import { PlacePhotos } from "./place-photos";
import { NgTemplateOutlet } from "@angular/common";
import { Component, Input } from "@angular/core";
import { graves, homesteads } from "./places";
@Component({
  imports: [NgTemplateOutlet, PlacePhotos],
  selector: "guide-locations",
  templateUrl: "./locations.html",
  styles: `
    main {
      max-width: 840px;
    }
    button {
      float: none;
      display: block;
      margin: 14px 0 0 auto;
    }
    article label {
      display: flex;
      align-items: center;
      gap: 14px;
      cursor: pointer;
      font: var(--display);
    }
    input[type="checkbox"] {
      flex: none;
      min-width: 26px;
      width: 26px;
      height: 26px;
      margin: 0;
      accent-color: var(--gold);
    }
    article:has(:checked) {
      border-color: var(--gold);
    }
    summary {
      padding: 12px 0;
      color: var(--gold);
    }
  `,
})
export class Locations {
  @Input({ required: true }) lang!: "pt" | "en";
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
      const saved: unknown = JSON.parse(localStorage.getItem(this.key) ?? "[]");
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
      localStorage.setItem(this.key, JSON.stringify([...this.done]));
      this.warning = false;
    } catch {
      this.warning = true;
    }
  }
}
