import { Component, Input } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import animals from "@app/compendium/animals.json";
import { progressStore } from "@core/progress-store";
import type { Language } from "@services/language.service";

const key = "rdr-art-v1";
type Step = [id: string, pt: string, en: string];

function animalName(id: number): string {
  const animal = animals.find((entry) => entry.id === id);
  if (!animal) throw new Error(`Unknown compendium animal: ${id}`);
  return animal.pt;
}

const hunts: Step[][] = [
  [
    ["rabbit", animalName(119), "Rabbit"],
    ["squirrel", "Esquilo", "Squirrel"],
  ],
  [
    ["cardinal", animalName(18), "Cardinal"],
    ["rat", "Rato", "Rat"],
    ["woodpecker", "Pica-pau", "Woodpecker"],
  ],
  [
    ["chipmunk", animalName(28), "Chipmunk"],
    ["oriole", "Corrupião", "Oriole"],
    ["robin", animalName(125), "Robin"],
    ["opossum", animalName(105), "Opossum"],
  ],
  [
    ["songbird", "Ave canora", "Songbird"],
    ["sparrow", "Pardal", "Sparrow"],
    ["toad", "Sapo", "Toad"],
    ["bullfrog", animalName(17), "Bullfrog"],
    ["skunk", animalName(131), "Skunk"],
  ],
  [
    ["waxwing", animalName(20), "Cedar waxwing"],
    ["bat", animalName(5), "Bat"],
    ["jay", "Gaio-azul", "Blue jay"],
    ["crow", "Corvo-americano", "American crow"],
    ["beaver", "Castor", "Beaver"],
  ],
];
const requests = hunts.map((items, i) => ({
  pt: "Pedido " + (i + 1) + (i === 4 ? " · Epílogo" : ""),
  en: "Request " + (i + 1) + (i === 4 ? " · Epilogue" : ""),
  items: items.concat([
    [
      "mail-" + (i + 1),
      "Pedido " + (i + 1) + " enviado pelo correio",
      "Request " + (i + 1) + " mailed",
    ],
  ]),
}));
const statue: Step[] = [
  [
    "invite",
    "Buscar o convite da Sra. Hobbs no correio após o último pedido.",
    "Collect Ms. Hobbs’ invitation at the post office after the last request.",
  ],
  [
    "visit",
    "Visitar a Sra. Hobbs a nordeste de Strawberry e receber a estátua.",
    "Visit Ms. Hobbs northeast of Strawberry to collect the statue.",
  ],
  [
    "display",
    "Após concluir o epílogo, colocar a estátua sobre a lareira da sala em Beecher’s Hope.",
    "After the epilogue, display the statue above the living room fireplace at Beecher’s Hope.",
  ],
];
const locations: Step[] = [
  ["bedroom", "Baú do quarto de John.", "Chest in John’s bedroom."],
  [
    "chimney",
    "Chaminé da lareira do mesmo quarto.",
    "Chimney in the same bedroom.",
  ],
  [
    "loft",
    "Baú no sótão acima da cozinha.",
    "Chest in the loft above the kitchen.",
  ],
  [
    "pen",
    "Carrinho de mão no cercado das ovelhas, junto ao celeiro.",
    "Wheelbarrow in the sheep pen by the barn.",
  ],
  [
    "barn",
    "Baú no andar superior do celeiro. Suba a escada.",
    "Chest upstairs in the barn. Use the ladder.",
  ],
  [
    "shann",
    "Topo do Monte Shann, ao norte de Strawberry. Pegue a estátua para finalizar.",
    "Summit of Mount Shann, north of Strawberry. Pick up the statue to finish.",
  ],
];

export const artGroups = [
  ...requests,
  { pt: "Estátua do esquilo", en: "Squirrel statue", items: statue },
  { pt: "Os seis esconderijos", en: "Six hiding places", items: locations },
];
@Component({
  imports: [TranslatePipe],
  selector: "guide-art",
  templateUrl: "./art.html",
  styleUrl: "./art.scss",
})
export class Art {
  @Input({ required: true }) lang!: Language;

  get pt() {
    return this.lang === "pt";
  }

  readonly groups = artGroups;
  readonly ids = new Set(
    this.groups.flatMap((g) => g.items.map((item) => item[0])),
  );
  readonly done = new Set<string>();
  pending = false;
  error = false;

  constructor() {
    try {
      const saved: unknown = JSON.parse(progressStore.getItem(key) ?? "[]");
      if (Array.isArray(saved))
        for (const id of saved) if (this.ids.has(id)) this.done.add(id);
    } catch {
      this.error = true;
    }
  }

  toggle(id: string) {
    if (!this.ids.has(id)) return;
    if (this.done.has(id)) this.done.delete(id);
    else this.done.add(id);
    try {
      progressStore.setItem(key, JSON.stringify([...this.done]));
      this.error = false;
    } catch {
      this.error = true;
    }
  }

  visible(items: Step[]) {
    return this.pending ? items.filter(([id]) => !this.done.has(id)) : items;
  }
}
