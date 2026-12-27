import { Component, Input, Output, EventEmitter } from "@angular/core";
import type animals from "./animals.json";
@Component({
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
      />{{ labels[action][english ? 1 : 0] }}</label
    >
  }`,
  styles: [
    `
      :host {
        display: grid;
        gap: 3px;
      }
      label {
        display: flex;
        align-items: center;
        gap: 9px;
        background: #242321;
        cursor: pointer;
        padding: 9px;
        font: 16px Georgia;
        text-transform: none;
      }
      :host-context(.tile) label {
        background: transparent;
        font-size: 15px;
        padding: 10px 4px;
        gap: 6px;
      }
      :host-context(.tile) label + label {
        border-top: 1px solid #423e36;
      }
      :host-context(.tile) label:hover {
        background: #ffffff08;
      }
      label:has(:checked) {
        color: var(--gold);
      }
      input {
        min-width: 0;
        flex: none;
        width: 19px;
        height: 19px;
        accent-color: var(--gold);
        margin: 0;
        padding: 0;
      }
    `,
  ],
})
export class Checklist {
  @Input({ required: true }) animal!: (typeof animals)[number];
  @Input({ required: true }) marks!: Set<string>;
  @Input() english = false;
  @Output() changed = new EventEmitter<string>();
  labels: Record<string, string[]> = {
    track: ["Rastreado", "Tracked"],
    study: ["Analisado", "Studied"],
    kill: ["Abatido", "Killed"],
    skin: ["Esfolado", "Skinned"],
    pluck: ["Depenado", "Plucked"],
    collect: ["Coletado", "Collected"],
  };
}
