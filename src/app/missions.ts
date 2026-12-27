import data from "../../missions.json";
export const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
export const difficultyLabels = [
  "Muito fácil",
  "Fácil",
  "Difícil",
  "Muito difícil",
] as const;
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
      level: difficultyLabels[tier - 1],
      search: norm(pt + " " + en),
    };
  })
  .sort((a, b) => a.score - b.score);
export type Mission = (typeof rows)[number];

export interface MissionFilters {
  q: string;
  ch: string;
  level: string;
  state: string;
  sort: string;
}
export function filterMissions(
  filters: MissionFilters,
  gold: ReadonlySet<string>,
) {
  const { q, ch, level, state, sort } = filters;
  const query = norm(q.trim());
  const matches = rows.filter(
    (m) =>
      (!ch || m.ch === Number(ch)) &&
      (!level || m.level === level) &&
      (!state || gold.has(m.id) === (state === "Ouro")) &&
      m.search.includes(query),
  );
  return sort
    ? matches
    : matches.sort((a, b) => a.ch - b.ch || Number(a.id) - Number(b.id));
}
