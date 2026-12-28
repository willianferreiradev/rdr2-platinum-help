import { Component, Input } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

@Component({
  imports: [TranslatePipe],
  selector: "guide-place-photos",
  templateUrl: "./place-photos.html",
  styleUrl: "./place-photos.scss",
})
export class PlacePhotos {
  @Input({ required: true }) name!: string;
  @Input({ required: true }) folder!: string;

  @Input({ required: true }) burial!: boolean;
  zoomed = false;
  readonly types = ["map", "photo"] as const;
  selected: "map" | "photo" | null = null;

  label(type: string) {
    return type === "map"
      ? "place_photos.map"
      : this.burial
        ? "place_photos.grave"
        : "place_photos.location";
  }

  open(type: "map" | "photo", viewer: HTMLDialogElement) {
    this.selected = type;
    viewer.showModal();
  }
}
