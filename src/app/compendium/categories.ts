export const categories = [
  { id: "gear", pt: "Equipamentos", en: "Equipment", goal: 10 },
  { id: "fish", pt: "Peixes", en: "Fish", goal: 10 },
  { id: "gangs", pt: "Gangues", en: "Gangs", goal: 6 },
  { id: "horses", pt: "Cavalos", en: "Horses", goal: 10 },
  { id: "plants", pt: "Plantas", en: "Plants", goal: 20 },
  { id: "weapons", pt: "Armas", en: "Weapons", goal: 48 },
];
export const trackers = [
  ...categories,
  { id: "herbalist", pt: "Herbalista 9", en: "Herbalist 9", goal: 43 },
];
export function trackerFor(route: string) {
  return trackers.find((item) => route === "#/compendium/" + item.id);
}
