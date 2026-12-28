import { Component, EventEmitter, Input, Output } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import type { Language } from "@services/language.service";
import type animals from "./animals.json";

@Component({
  imports: [TranslatePipe],
  host: {
    role: "group",
    "[attr.aria-label]": "animal[lang]",
  },
  selector: "animal-checks",
  template: ` @for (action of animal.actions; track action) {
    <label
      ><input
        type="checkbox"
        [checked]="marks.has(animal.id + '-' + action)"
        (change)="changed.emit(animal.id + '-' + action)"
      />{{ "actions." + action | translate }}</label
    >
  }`,
  styleUrl: "./checklist.scss",
})
export class Checklist {
  @Input({ required: true }) animal!: (typeof animals)[number];
  @Input({ required: true }) marks!: Set<string>;
  @Input() lang: Language = "pt";
  @Output() changed = new EventEmitter<string>();
}
