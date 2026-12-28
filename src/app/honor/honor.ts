import { Component, Input } from "@angular/core";

const debt = [
  "Empréstimos e Outros Pecados",
  "Money Lending and Other Sins",
] as const;
const love = [
  "O Caminho do Amor Verdadeiro",
  "The Course of True Love",
] as const;
const rows: [number, string, string, string, string, string][] = [
  [
    2,
    "debts2",
    ...debt,
    "I–III",
    "Fale com Strauss em Horseshoe Overlook e faça as três cobranças.|See Strauss at Horseshoe Overlook and collect all three debts.",
  ],
  [
    2,
    "snake",
    "Óleo de Cobra Bom e Honesto",
    "Good, Honest, Snake Oil",
    "",
    "Procure o cartaz na delegacia de Valentine.|Check the bounty poster at the Valentine sheriff’s office.",
  ],
  [
    2,
    "mary2",
    "Um Amor Verdadeiro",
    "We Loved Once and True",
    "I–III",
    "Leia a carta de Mary na barraca de Arthur e aceite ajudar.|Read Mary’s letter in Arthur’s tent and agree to help.",
  ],
  [
    3,
    "beau",
    ...love,
    "I–III",
    "Procure Beau Gray em Caliga Hall, perto de Rhodes.|Find Beau Gray at Caliga Hall near Rhodes.",
  ],
  [
    3,
    "debts3",
    ...debt,
    "IV",
    "Fale com Strauss em Clemens Point e conclua as cobranças.|Talk to Strauss at Clemens Point and collect the debts.",
  ],
  [
    4,
    "brother",
    "Ajude um Irmão",
    "Help a Brother Out",
    "",
    "Procure o irmão Dorkins no mercado de Saint Denis.|Find Brother Dorkins at the Saint Denis market.",
  ],
  [
    4,
    "sister",
    "Irmãos e Irmãs, Todos Nós",
    "Brothers and Sisters, One and All",
    "",
    "Algumas horas após ajudar Dorkins, procure-o na igreja de Saint Denis.|A few hours after helping Dorkins, find him at the church in Saint Denis.",
  ],
  [
    4,
    "mary4",
    "Paternidade e Outros Sonhos",
    "Fatherhood and Other Dreams",
    "I–II",
    "Leia a carta no quarto de Arthur em Shady Belle e ajude Mary.|Read the letter in Arthur’s room at Shady Belle and help Mary.",
  ],
  [
    4,
    "debts4",
    ...debt,
    "V",
    "Procure Strauss em Shady Belle e faça a cobrança.|See Strauss at Shady Belle and collect the debt.",
  ],
  [
    6,
    "edith",
    "Não Busque Absolvição",
    "Do Not Seek Absolution",
    "I–II",
    "Honra +4 ou superior. Procure Edith Downes em Annesburg.|Honor rank +4 or higher. Find Edith Downes in Annesburg.",
  ],
  [
    6,
    "angels",
    "De Homens e Anjos",
    "Of Men and Angels",
    "I–II",
    "Após ajudar Dorkins e a irmã no capítulo 4, visite a irmã Calderón na igreja de Saint Denis antes que ela viaje ao México.|After helping Dorkins and the sister in Chapter 4, visit Sister Calderón at the Saint Denis church before she leaves for Mexico.",
  ],
  [
    6,
    "penelope",
    ...love,
    "IV–V",
    "Leia a carta de Penelope na barraca de Arthur.|Read Penelope’s letter in Arthur’s tent.",
  ],
  [
    6,
    "rain",
    "Arqueologia para Iniciantes",
    "Archeology for Beginners",
    "",
    "Aceite ajudar Chuva Repentina em Fúria Desencadeada. Visite a reserva Wapiti.|Agree to help Rains Fall in A Rage Unleashed. Visit Wapiti Reservation.",
  ],
  [
    6,
    "monroe",
    "Honra Entre Ladrões",
    "Honor, Amongst Thieves",
    "",
    "Durante Arqueologia para Iniciantes, aceite o pedido do capitão Monroe. Volte a Wapiti.|Accept Captain Monroe’s request during Archeology for Beginners. Return to Wapiti.",
  ],
  [
    6,
    "debts6",
    ...debt,
    "VI–VII",
    "Procure Strauss em Beaver Hollow e volte após as cobranças.|Find Strauss at Beaver Hollow and return after collecting the debts.",
  ],
  [
    6,
    "sadie",
    "Sra. Sadie Adler, Viúva",
    "Mrs. Sadie Adler, Widow",
    "I–II",
    "Fale com Sadie em Beaver Hollow e aceite ajudá-la.|Talk to Sadie at Beaver Hollow and agree to help.",
  ],
];
const key = "rdr-honor-v1";
function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
@Component({
  selector: "guide-honor",
  templateUrl: "./honor.html",
  styles: `
    main {
      max-width: 840px;
    }
    label {
      display: flex;
      align-items: flex-start;
      gap: 14px;
      cursor: pointer;
      padding: 18px;
      background: var(--panel);
      border-left: 3px solid var(--line);
      margin: 10px 0;
    }
    label:has(:checked) {
      border-color: var(--gold);
    }
    input[type="checkbox"] {
      min-width: 22px;
      width: 22px;
      height: 22px;
      flex: none;
      accent-color: var(--gold);
      margin: 4px 0;
    }
    span {
      font: var(--display);
      text-transform: none;
    }
    small {
      color: var(--gold);
    }
    p {
      margin: 6px 0;
    }
    h2 {
      margin: 28px 0 8px;
    }
  `,
})
export class Honor {
  @Input({ required: true }) lang!: "pt" | "en";
  get pt() {
    return this.lang === "pt";
  }
  items = rows.map(([chapter, id, pt, en, parts, tips]) => ({
    chapter,
    id,
    pt,
    en,
    parts,
    tips: tips.split("|"),
    search: normalize([pt, en, parts, tips].join(" ")),
  }));
  chapters = [2, 3, 4, 6];
  query = "";
  chapter = 0;
  pending = false;
  error = false;
  done = new Set<string>();
  constructor() {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (!Array.isArray(saved)) throw Error();
      for (const item of this.items)
        if (saved.includes(item.id)) this.done.add(item.id);
    } catch {
      this.error = true;
    }
  }
  toggle(id: string) {
    if (this.done.has(id)) this.done.delete(id);
    else this.done.add(id);
    try {
      localStorage.setItem(key, JSON.stringify([...this.done]));
      this.error = false;
    } catch {
      this.error = true;
    }
  }
  get visible() {
    const words = normalize(this.query).split(" ");
    return this.items.filter(
      (m) =>
        (!this.chapter || m.chapter === this.chapter) &&
        (!this.pending || !this.done.has(m.id)) &&
        words.every((w) => m.search.includes(w)),
    );
  }
}
