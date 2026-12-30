import { Component, Input } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import { categories } from "@app/compendium/categories";
import { progressStore } from "@core/progress-store";
import type { Language } from "@services/language.service";
import { sections } from "./requirements";

const key = "rdr-west-v1";
const ids = new Set(
  sections.flatMap((section) => section.items.map((item) => item.id)),
);
@Component({
  imports: [TranslatePipe],
  selector: "guide-west",
  templateUrl: "./west.html",
  styleUrl: "./west.scss",
})
export class West {
  readonly links = new Map([
    ...categories.map((item) => [item.id, item] as const),
    [
      "animals",
      { pt: "Animais", es: "Animales", en: "Animals", id: "animals", goal: 50 },
    ] as const,
    [
      "challenges",
      {
        pt: "Herbalista 9",
        es: "Herbolario 9",
        en: "Herbalist 9",
        id: "herbalist",
        goal: 43,
      },
    ] as const,
  ]);
  @Input({ required: true }) lang!: Language;

  get pt() {
    return this.lang === "pt";
  }

  get sections() {
    return sections;
  }

  readonly total = ids.size;
  readonly done = new Set<string>();
  pending = false;
  error = false;

  constructor() {
    try {
      const saved: unknown = JSON.parse(progressStore.getItem(key) ?? "[]");
      if (!Array.isArray(saved)) throw Error();
      for (const id of saved) if (ids.has(id)) this.done.add(id);
    } catch {
      this.error = true;
    }
  }

  count(section: (typeof sections)[number]) {
    return section.items.filter((item) => this.done.has(item.id)).length;
  }

  toggle(id: string) {
    if (!ids.has(id)) return;
    if (this.done.has(id)) this.done.delete(id);
    else this.done.add(id);
    try {
      progressStore.setItem(key, JSON.stringify([...this.done]));
      this.error = false;
    } catch {
      this.error = true;
    }
  }
}
