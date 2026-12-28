import { categories } from "../compendium/categories";
import { Component, Input } from "@angular/core";
import { sections } from "./requirements";
const key = "rdr-west-v1";
const ids = new Set(
  sections.flatMap((section) => section.items.map((item) => item.id)),
);
@Component({
  selector: "guide-west",
  templateUrl: "./west.html",
  styles: `
    main {
      max-width: 840px;
    }
    button[aria-pressed] {
      display: block;
      float: none;
      margin: 12px 0 0 auto;
    }
    article {
      padding-block: 10px;
    }
    label {
      display: flex;
      align-items: center;
      gap: 14px;
      min-height: 48px;
      padding: 8px 0;
      cursor: pointer;
      line-height: 1.5;
    }
    article a {
      display: inline-block;
      margin: 0 0 10px 38px;
      padding: 8px 0;
      color: var(--gold);
    }
    label + label,
    a + label {
      border-top: 1px solid var(--line);
    }
    input[type="checkbox"] {
      flex: none;
      width: 24px;
      min-width: 24px;
      height: 24px;
      margin: 0;
      accent-color: var(--gold);
    }
    h2 {
      margin-top: 22px;
    }
    h2 span {
      color: var(--gold);
      white-space: nowrap;
    }
  `,
})
export class West {
  readonly links = new Map([
    ...categories.map((item) => [item.id, item] as const),
    [
      "animals",
      { pt: "Animais", en: "Animals", id: "animals", goal: 50 },
    ] as const,
    [
      "challenges",
      { pt: "Herbalista 9", en: "Herbalist 9", id: "herbalist", goal: 43 },
    ] as const,
  ]);
  @Input({ required: true }) lang!: "pt" | "en";
  get pt() {
    return this.lang === "pt";
  }
  readonly sections = sections;
  readonly total = ids.size;
  readonly done = new Set<string>();
  pending = false;
  error = false;
  constructor() {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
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
      localStorage.setItem(key, JSON.stringify([...this.done]));
      this.error = false;
    } catch {
      this.error = true;
    }
  }
}
