import { Component, Input, ViewChild } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import type { Language } from "@services/language.service";
import { Support } from "./support";

@Component({
  selector: "guide-home",
  imports: [TranslatePipe, Support],
  templateUrl: "./home.html",
  styleUrl: "./home.scss",
})
export class Home {
  @Input({ required: true }) lang!: Language;
  @Input() preferenceError = false;
  @ViewChild(Support) private support?: Support;

  showPix() {
    this.support?.showPix();
  }
}
