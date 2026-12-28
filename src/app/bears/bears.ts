import { Component, Input } from "@angular/core";

const key = "rdr-bears-v1";

@Component({
  selector: "guide-bears",
  templateUrl: "./bears.html",
  styles: `
    main {
      max-width: 840px;
    }
    div {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }
    button {
      float: none;
      margin: 0;
      min-height: 44px;
      white-space: nowrap;
    }
    button:disabled {
      opacity: 0.65;
      cursor: default;
    }
    h2 {
      color: var(--gold);
    }
    li + li {
      margin-top: 8px;
    }
  `,
})
export class Bears {
  @Input({ required: true }) lang!: "pt" | "en";
  readonly goal = 18;
  count = 0;
  error = false;
  get pt() {
    return this.lang === "pt";
  }
  constructor() {
    try {
      const value: unknown = JSON.parse(localStorage.getItem(key) ?? "0");
      if (
        typeof value === "number" &&
        Number.isInteger(value) &&
        value >= 0 &&
        value <= this.goal
      )
        this.count = value;
      else this.error = true;
    } catch {
      this.error = true;
    }
  }
  change(delta: 1 | -1) {
    const next = this.count + delta;
    if (next < 0 || next > this.goal) return;
    this.count = next;
    try {
      localStorage.setItem(key, String(next));
      this.error = false;
    } catch {
      this.error = true;
    }
  }
}
