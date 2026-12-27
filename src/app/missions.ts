import data from "../../missions.json";
export const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
export const rows = (data as [number, string, string, string, string[]][])
  .map(([ch, id, en, pt, list]) => {
    const score =
      list.length * 10 +
      list.filter((x) => /tiros|acerto|dano|cura|min|\d s/.test(x)).length;
    const tier = list.length === 1 ? 1 : score <= 21 ? 2 : score <= 33 ? 3 : 4;
    return {
      ch,
      id,
      en,
      pt,
      list,
      score,
      tier,
      level: ["Muito fácil", "Fácil", "Difícil", "Muito difícil"][tier - 1],
    };
  })
  .sort((a, b) => a.score - b.score);
export type Mission = (typeof rows)[number];
