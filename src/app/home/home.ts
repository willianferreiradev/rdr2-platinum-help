import { Component, Input } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import type { Language } from "@services/language.service";

@Component({
  selector: "guide-home",
  imports: [TranslatePipe],
  templateUrl: "./home.html",
  styleUrl: "./home.scss",
})
export class Home {
  @Input({ required: true }) lang!: Language;
  @Input() preferenceError = false;
}
