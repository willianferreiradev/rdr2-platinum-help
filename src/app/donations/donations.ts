import { Component, Input } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import { progressStore } from "@core/progress-store";
import type { Language } from "@services/language.service";

const key = "rdr-donations-v1";

@Component({
  imports: [TranslatePipe],
  selector: "guide-donations",
  templateUrl: "./donations.html",
  styleUrl: "./donations.scss",
})
export class Donations {
  @Input({ required: true }) lang!: Language;
  readonly goal = 25000;
  entries: number[] = [];
  invalid = false;
  error = false;

  get pt() {
    return this.lang === "pt";
  }

  get total() {
    return this.entries.reduce((sum, value) => sum + value, 0);
  }

  get last() {
    return this.entries.at(-1);
  }

  constructor() {
    try {
      const saved: unknown = JSON.parse(progressStore.getItem(key) ?? "[]");
      if (
        Array.isArray(saved) &&
        saved.every((v) => Number.isSafeInteger(v) && v > 0 && v <= 99999999)
      )
        this.entries = saved;
      else this.error = true;
    } catch {
      this.error = true;
    }
  }

  money(cents: number) {
    return "$" + (cents / 100).toFixed(2).replace(".", this.pt ? "," : ".");
  }

  add(value: string) {
    const match = /^(\d{1,6})(?:[.,](\d{1,2}))?$/.exec(value.trim());
    const cents = match
      ? Number(match[1]) * 100 + Number((match[2] ?? "").padEnd(2, "0"))
      : 0;
    this.invalid = cents === 0;
    if (this.invalid) return false;
    this.entries.push(cents);
    this.save();
    return true;
  }

  undo() {
    this.entries.pop();
    this.invalid = false;
    this.save();
  }

  private save() {
    try {
      progressStore.setItem(key, JSON.stringify(this.entries));
      this.error = false;
    } catch {
      this.error = true;
    }
  }
}
