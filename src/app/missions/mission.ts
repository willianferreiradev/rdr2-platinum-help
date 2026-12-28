import { Component, EventEmitter, Input, Output } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import type { Mission } from "./missions";

const icons: [RegExp, string][] = [
  [/cura proibida|itens de cura/i, "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z M3 3l18 18"],
  [/dano|ferimento/i, "M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6Z"],
  [
    /cabeça/i,
    "M7 21v-4a8 8 0 1 1 10 0v4Z M10 18v3m4-3v3 M7 11a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0 M14 11a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0",
  ],
  [
    /acerto\b|precisão/i,
    "M4 12a8 8 0 1 0 16 0a8 8 0 1 0-16 0 M12 1v6m0 10v6M1 12h6m10 0h6M12 12h.1",
  ],
  [
    /tempo total|\d+\s*(min|s|segundos?)\b/i,
    "M4 14a8 8 0 1 0 16 0a8 8 0 1 0-16 0 M9 2h6m-3 0v4m6 2 2-2M12 10v4l3 2",
  ],
];
@Component({
  imports: [TranslatePipe],
  selector: "guide-mission",
  styleUrl: "./mission.scss",
  templateUrl: "./mission.html",
})
export class MissionCard {
  objectiveIcon(text: string) {
    return (
      icons.find(([pattern]) => pattern.test(text))?.[1] ??
      "M12 2l3 7 7 .6-5.4 5 1.6 7L12 18l-6.2 3.6 1.6-7-5.4-5L9 9Z"
    );
  }

  @Input({ required: true }) m!: Mission;
  @Input() done = false;
  @Output() mark = new EventEmitter<void>();
}
