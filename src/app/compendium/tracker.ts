import { Component, Input } from "@angular/core";
import { trackers } from "./categories";
import { plants } from "./plants";
@Component({
  selector: "guide-tracker",
  templateUrl: "./tracker.html",
  styles: `
    main {
      max-width: 840px;
    }
    label {
      display: flex;
      align-items: center;
      gap: 14px;
      min-height: 58px;
      cursor: pointer;
    }
    input[type="checkbox"] {
      flex: none;
      width: 24px;
      min-width: 24px;
      height: 24px;
      accent-color: var(--gold);
    }
    span {
      display: block;
      color: #cfc7b8;
      font-size: 15px;
    }
    div {
      display: flex;
      gap: 10px;
    }
    button {
      margin: 0;
      float: none;
      min-height: 44px;
    }
    a {
      display: inline-block;
      color: var(--gold);
      padding: 12px 0;
    }
  `,
})
export class Tracker {
  @Input({ required: true }) lang!: "pt" | "en";
  @Input({ required: true }) set category(value: (typeof trackers)[number]) {
    this.item = value;
    this.count = 0;
    this.done.clear();
    this.error = false;
    try {
      const saved = JSON.parse(localStorage.getItem(this.key) ?? "null");
      if (this.isPlant && Array.isArray(saved)) {
        for (const [, id] of plants) if (saved.includes(id)) this.done.add(id);
        this.count = this.done.size;
      } else if (
        !this.isPlant &&
        Number.isInteger(saved) &&
        saved >= 0 &&
        saved <= value.goal
      )
        this.count = saved;
    } catch {
      this.error = true;
    }
  }
  item!: (typeof trackers)[number];
  readonly plants = plants;
  done = new Set<string>();
  count = 0;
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
    else this.done.add(id);
    this.count = this.done.size;
    this.save();
  }
  change(delta: number) {
    this.count = Math.max(0, Math.min(this.item.goal, this.count + delta));
    this.save();
  }
  private save() {
    try {
      localStorage.setItem(
        this.key,
        JSON.stringify(this.isPlant ? [...this.done] : this.count),
      );
      this.error = false;
    } catch {
      this.error = true;
    }
  }
}
