import { Component, Input } from "@angular/core";
@Component({
  selector: "guide-back-button",
  templateUrl: "./back-button.html",
  styleUrl: "./back-button.css",
})
export class BackButton {
  @Input({ required: true }) page!: string;
  @Input({ required: true }) lang!: "pt" | "en";
  goBack() {
    if (history.state?.guidePrevious) {
      history.back();
      return;
    }
    const parent = this.page.slice(0, this.page.lastIndexOf("/"));
    location.replace(parent.length > 1 ? parent : "#/");
  }
}
