import { Component, ElementRef, ViewChild } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

@Component({
  selector: "guide-pix",
  imports: [TranslatePipe],
  templateUrl: "./pix.html",
  styleUrl: "./pix.scss",
})
export class Pix {
  @ViewChild("dialog") private dialog!: ElementRef<HTMLDialogElement>;

  open() {
    this.copyStatus = "idle";
    this.dialog.nativeElement.showModal();
  }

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
}
