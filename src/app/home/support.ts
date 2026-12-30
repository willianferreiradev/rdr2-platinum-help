import { Component, Input, output } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import { categories } from "@app/compendium/categories";
import type { Language } from "@services/language.service";

@Component({
  selector: "guide-support",
  imports: [TranslatePipe],
  templateUrl: "./support.html",
  styleUrl: "./support.scss",
})
export class Support {
  @Input() lang: Language = "pt";
  readonly categories = categories;
  readonly coffeeRequested = output<void>();
}
