import { Component, Input, Output, EventEmitter } from "@angular/core";
import type { Mission } from "./missions";
@Component({ selector: "guide-mission", templateUrl: "./mission.html" })
export class MissionCard {
  @Input({ required: true }) m!: Mission;
  @Input() done = false;
  @Output() mark = new EventEmitter<void>();
}
