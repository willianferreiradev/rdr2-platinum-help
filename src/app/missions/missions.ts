import goldGuide from "./gold.json";
// Ranks and titles follow RDR2_Gold_Rush_70_missoes_PT_BR.pdf.
// Other ratings: https://www.playstationtrophies.org/forum/topic/305934-gold-medal-video-guides-w-commentary/
// Medium = Moderada, Hard = Difícil, Avoid = Muito difícil.
const guide: Record<string, { rank?: number; pt?: string; level: string }> =
  goldGuide;
import data from "../../../missions.json";
export const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
export const difficultyLabels = [
  "Muito fácil",
  "Fácil",
  "Moderada",
  "Difícil",
  "Muito difícil",
] as const;
export const rows = (data as [number, string, string, string, string[]][])
  .map(([ch, id, en, pt, list]) => {
    const { rank, level, pt: title } = guide[id];
    const tier = difficultyLabels.findIndex((label) => label === level) + 1;
    return {
      ch,
      id,
      en,
      pt: title ?? pt,
      list: list.map((item) => item.replace(/(≥\s*\d+%)\+/g, "$1")),
      tier,
      level,
      rank,
      search: norm([pt, title, en].join(" ")),
    };
  })
  .sort((a, b) => a.tier - b.tier || Number(a.id) - Number(b.id));
export type Mission = (typeof rows)[number];

export interface MissionFilters {
  q: string;
  ch: string;
  level: string;
  state: string;
  sort: string;
  recommended?: boolean;
}
export function filterMissions(
  filters: MissionFilters,
  gold: ReadonlySet<string>,
) {
  const { q, ch, level, state, sort } = filters;
  const query = norm(q.trim());
  const matches = rows.filter(
    (m) =>
      (!filters.recommended || !!m.rank) &&
      (!ch || m.ch === Number(ch)) &&
      (!level || m.level === level) &&
      (!state || gold.has(m.id) === (state === "Ouro")) &&
      m.search.includes(query),
  );
  return sort
    ? matches
    : filters.recommended
      ? matches.sort((a, b) => (a.rank ?? 0) - (b.rank ?? 0))
      : matches.sort((a, b) => a.ch - b.ch || Number(a.id) - Number(b.id));
}
