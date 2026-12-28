import { Component, Input } from "@angular/core";

@Component({
  selector: "guide-place-photos",
  templateUrl: "./place-photos.html",
  styleUrl: "./place-photos.css",
})
export class PlacePhotos {
  @Input({ required: true }) name!: string;
  @Input({ required: true }) folder!: string;
  @Input({ required: true }) pt!: boolean;
  @Input({ required: true }) burial!: boolean;
  zoomed = false;
  readonly types = ["map", "photo"] as const;
  selected: "map" | "photo" | null = null;
  label(type: string) {
    if (type === "map") return this.pt ? "Mapa" : "Map";
    if (this.burial) return this.pt ? "Túmulo" : "Grave";
    return this.pt ? "Local" : "Location";
  }
  open(type: "map" | "photo", viewer: HTMLDialogElement) {
    this.selected = type;
    viewer.showModal();
  }
}
