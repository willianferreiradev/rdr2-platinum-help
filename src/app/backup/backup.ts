import { Component } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import { combine, saveSnapshot, snapshot } from "./snapshot";
import { validateBackup } from "./validate-backup";

@Component({
  imports: [TranslatePipe],
  selector: "guide-backup",
  templateUrl: "./backup.html",
  styleUrl: "./backup.scss",
})
export class Backup {
  pending: ReturnType<typeof validateBackup> | null = null;
  error = false;

  current() {
    return snapshot();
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
      if (file.size > 1000000) throw Error();
      const raw = JSON.parse(await file.text());
      this.pending = validateBackup(raw);
    } catch {
      this.error = true;
    }
  }

  apply() {
    if (!this.pending) return;
    try {
      saveSnapshot(combine(this.current(), this.pending));
      location.reload();
    } catch {
      this.error = true;
    }
  }
}
