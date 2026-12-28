import { Component, Input } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import type { Language } from "@services/language.service";
import { validateBackup } from "./validate-backup";

@Component({
  imports: [TranslatePipe],
  selector: "guide-backup",
  templateUrl: "./backup.html",
  styleUrl: "./backup.scss",
})
export class Backup {
  @Input() lang: Language = "pt";
  pending: ReturnType<typeof validateBackup> | null = null;
  error = false;

  current() {
    return validateBackup({
      format: "rdr2-platinum-help/v1",
      gold: JSON.parse(localStorage.getItem("rdr-gold-v1") ?? "[]"),
      marks: JSON.parse(localStorage.getItem("rdr-fauna-v1") ?? "[]"),
      lang: this.lang,
      expanded: localStorage.getItem("rdr-expanded") === "true",
    });
  }

  download() {
    try {
      this.error = false;
      const link = document.createElement("a");
      link.download = "rdr2-" + new Date().toISOString().slice(0, 10) + ".json";
      const url = URL.createObjectURL(
        new Blob([JSON.stringify(this.current())], {
          type: "application/json",
        }),
      );
      link.href = url;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch {
      this.error = true;
    }
  }

  async read(input: HTMLInputElement) {
    const file = input.files?.[0];
    input.value = "";
    this.pending = null;
    this.error = false;
    if (!file) return;
    try {
      if (file.size > 100000) throw Error();
      this.pending = validateBackup(JSON.parse(await file.text()));
    } catch {
      this.error = true;
    }
  }

  apply() {
    if (!this.pending) return;
    try {
      const data = this.pending,
        old = this.current();
      const merged = validateBackup({
        ...data,
        gold: old.gold.concat(data.gold),
        marks: old.marks.concat(data.marks),
      });
      localStorage.setItem("rdr-fauna-v1", JSON.stringify(merged.marks));
      localStorage.setItem("rdr-gold-v1", JSON.stringify(merged.gold));
      localStorage.setItem("rdr-compendium-lang", merged.lang);
      localStorage.setItem("rdr-expanded", String(merged.expanded));
      location.reload();
    } catch {
      this.error = true;
    }
  }
}
