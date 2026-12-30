export const categories = [
  { id: "gear", es: "Equipo", pt: "Equipamentos", en: "Equipment", goal: 10 },
  { id: "fish", es: "Peces", pt: "Peixes", en: "Fish", goal: 10 },
  { id: "gangs", es: "Bandas", pt: "Gangues", en: "Gangs", goal: 6 },
  { id: "plants", es: "Plantas", pt: "Plantas", en: "Plants", goal: 20 },
  { id: "horses", es: "Caballos", pt: "Cavalos", en: "Horses", goal: 10 },
  { id: "weapons", es: "Armas", pt: "Armas", en: "Weapons", goal: 48 },
  {
    id: "cards",
    pt: "Cartas de cigarro",
    en: "Cigarette cards",
    es: "Estampas de cigarrillos",
    goal: 12,
  },
];
export const trackers = [
  ...categories,
  {
    id: "herbalist",
    es: "Herbolario 9",
    pt: "Herbalista 9",
    en: "Herbalist 9",
    goal: 43,
  },
];
export function trackerFor(route: string) {
  return trackers.find(
    (item) =>
      route.split("/").slice(0, 3).join("/") === "#/compendium/" + item.id,
  );
}
