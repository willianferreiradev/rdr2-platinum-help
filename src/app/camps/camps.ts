import { Component, Input } from "@angular/core";

const key = "rdr-camps-v1";
@Component({
  selector: "guide-camps",
  templateUrl: "./camps.html",
  styles: `
    main {
      max-width: 840px;
    }
    button[aria-pressed] {
      display: block;
      float: none;
      margin: 12px 0 0 auto;
    }
    label {
      display: flex;
      align-items: center;
      gap: 14px;
      cursor: pointer;
    }
    input[type="checkbox"] {
      flex: none;
      width: 26px;
      height: 26px;
      min-width: 26px;
      margin: 0;
      accent-color: var(--gold);
    }
    article:has(:checked) {
      border-color: var(--gold);
    }
    small {
      color: var(--gold);
    }
    label span {
      font: var(--display);
    }
    p {
      margin: 8px 0;
    }
    ul {
      padding-left: 22px;
      margin: 8px 0;
    }
    li::marker {
      color: var(--gold);
    }
  `,
})
export class Camps {
  @Input({ required: true }) lang!: "pt" | "en";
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
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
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
      localStorage.setItem(key, JSON.stringify([...this.done]));
      this.error = false;
    } catch {
      this.error = true;
    }
  }
}
