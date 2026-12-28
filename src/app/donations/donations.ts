import { Component, Input } from "@angular/core";

const key = "rdr-donations-v1";

@Component({
  selector: "guide-donations",
  templateUrl: "./donations.html",
  styles: `
    main {
      max-width: 840px;
    }
    form {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    label {
      width: 100%;
    }
    input {
      min-width: min(100%, 145px);
    }
    button {
      float: none;
      margin: 0;
      min-height: 44px;
      white-space: nowrap;
    }
    p {
      margin: 8px 0;
    }
    h2 {
      color: var(--gold);
    }
  `,
})
export class Donations {
  @Input({ required: true }) lang!: "pt" | "en";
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
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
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
      localStorage.setItem(key, JSON.stringify(this.entries));
      this.error = false;
    } catch {
      this.error = true;
    }
  }
}
