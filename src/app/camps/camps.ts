import { Component, Input } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import { progressStore } from "@core/progress-store";
import type { Language } from "@services/language.service";

const key = "rdr-camps-v1";
@Component({
  imports: [TranslatePipe],
  selector: "guide-camps",
  templateUrl: "./camps.html",
  styleUrl: "./camps.scss",
})
export class Camps {
  @Input({ required: true }) lang!: Language;

  get pt() {
    return this.lang === "pt";
  }

  camps = [
    {
      chapter: 2,
      name: "Horseshoe Overlook",
      pt: ["Caçar bisões com Charles", "Assaltar uma casa com Javier"],
      en: ["Hunt bison with Charles", "Rob a homestead with Javier"],
    },
    {
      chapter: 3,
      name: "Clemens Point",
      pt: [
        "Pescar com Javier ou Kieran",
        "Assaltar uma diligência com Sean ou Bill",
      ],
      en: [
        "Go fishing with Javier or Kieran",
        "Rob a stagecoach with Sean or Bill",
      ],
    },
    {
      chapter: 4,
      name: "Shady Belle",
      pt: [
        "Caçar com Pearson",
        "Roubar gado com o Tio",
        "Assaltar uma diligência com Lenny ou Micah",
      ],
      en: [
        "Go hunting with Pearson",
        "Steal cattle with Uncle",
        "Rob a stagecoach with Lenny or Micah",
      ],
    },
  ];
  done = new Set<number>();
  error = false;
  pending = false;

  constructor() {
    try {
      const saved: unknown = JSON.parse(progressStore.getItem(key) ?? "[]");
      if (!Array.isArray(saved)) throw Error();
      for (const { chapter } of this.camps)
        if (saved.includes(chapter)) this.done.add(chapter);
    } catch {
      this.error = true;
    }
  }

  toggle(chapter: number) {
    if (this.done.has(chapter)) this.done.delete(chapter);
    else this.done.add(chapter);
    try {
      progressStore.setItem(key, JSON.stringify([...this.done]));
      this.error = false;
    } catch {
      this.error = true;
    }
  }
}
