import { Component, Input, ViewChild } from "@angular/core";
import { Support } from "./support";
@Component({
  selector: "guide-home",
  imports: [Support],
  templateUrl: "./home.html",
  styleUrl: "./home.css",
})
export class Home {
  @Input({ required: true }) lang!: "pt" | "en";
  @Input() preferenceError = false;
  @ViewChild(Support) private support?: Support;
  invite() {
    this.support?.invite();
  }
}
