import { Component, EventEmitter, Input, Output } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import type animals from "./animals.json";

@Component({
  imports: [TranslatePipe],
  host: {
    role: "group",
    "[attr.aria-label]": "english ? animal.en : animal.pt",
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
  @Input() english = false;
  @Output() changed = new EventEmitter<string>();
}
