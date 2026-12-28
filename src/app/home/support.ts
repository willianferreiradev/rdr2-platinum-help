import { Component, ElementRef, Input, ViewChild } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import { Backup } from "@app/backup/backup";
import type { Language } from "@services/language.service";

@Component({
  selector: "guide-support",
  imports: [TranslatePipe, Backup],
  templateUrl: "./support.html",
  styleUrl: "./support.scss",
})
export class Support {
  @Input({ required: true }) lang!: Language;
  @ViewChild("supportTitle") private title?: ElementRef<HTMLElement>;
  readonly pixKey = "13226655-b0c3-4c48-a0ed-b458b031710d";
  copyStatus: "idle" | "done" | "manual" = "idle";

  async copyPix(field: HTMLInputElement) {
    try {
      await navigator.clipboard.writeText(this.pixKey);
      this.copyStatus = "done";
    } catch {
      field.focus();
      field.select();
      this.copyStatus = "manual";
    }
  }

  showPix() {
    const title = this.title?.nativeElement;
    title?.focus({ preventScroll: true });
    title?.closest("section")?.scrollIntoView({
      block: "center",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
}
