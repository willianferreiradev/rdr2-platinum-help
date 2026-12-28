import { Component, Input } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

@Component({
  imports: [TranslatePipe],
  selector: "guide-back-button",
  templateUrl: "./back-button.html",
  styleUrl: "./back-button.scss",
})
export class BackButton {
  @Input({ required: true }) page!: string;

  goBack() {
    if (history.state?.guidePrevious) {
      history.back();
      return;
    }
    const parent = this.page.slice(0, this.page.lastIndexOf("/"));
    location.replace(parent.length > 1 ? parent : "#/");
  }
}
