import { Component, Input } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import { progressStore } from "@core/progress-store";
import type { Language } from "@services/language.service";

const key = "rdr-bears-v1";

@Component({
  imports: [TranslatePipe],
  selector: "guide-bears",
  templateUrl: "./bears.html",
  styleUrl: "./bears.scss",
})
export class Bears {
  @Input({ required: true }) lang!: Language;
  readonly goal = 18;
  count = 0;
  error = false;

  get pt() {
    return this.lang === "pt";
  }

  constructor() {
    try {
      const value: unknown = JSON.parse(progressStore.getItem(key) ?? "0");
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
      progressStore.setItem(key, String(next));
      this.error = false;
    } catch {
      this.error = true;
    }
  }
}
