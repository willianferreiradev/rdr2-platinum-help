import { artGroups } from "@app/art/art";
import { catalog } from "@app/compendium/catalog";
import { trackers } from "@app/compendium/categories";
import { rows as honor } from "@app/honor/honor";
import { graves, homesteads } from "@app/locations/places";
import { trophies } from "@app/online/trophies";
import { sections } from "@app/west/requirements";
import { progressStore } from "@core/progress-store";

const lists: Record<string, readonly (string | number)[]> = {
  art: artGroups.flatMap((g) => g.items.map((i) => i[0])),
  honor: honor.map((i) => i[1]),
  camps: [2, 3, 4],
  graves: graves.map((i) => i[0]),
  homesteads: homesteads.map((i) => i[0]),
  online: trophies.map((t) => t.id),
  west: sections.flatMap((s) => s.items.map((i) => i.id)),
};
const goals = new Map<string, number>();
for (const t of trackers) {
  const key = "compendium-" + t.id;
  lists[key] = catalog[t.id].map((i) => i.en);
  if (!["plants", "herbalist"].includes(t.id))
    goals.set(key, t.id === "cards" ? 0 : t.goal);
}
const keys = [...Object.keys(lists), "donations", "bears"];
type Progress = Record<string, unknown>;
function list(value: unknown): unknown[] {
  if (!Array.isArray(value)) throw Error();
  return value;
}

function count(value: unknown, max: number) {
  if (
    typeof value !== "number" ||
    !Number.isInteger(value) ||
    value < 0 ||
    value > max
  )
    throw Error();
  return value;
}

function object(value: unknown): Progress {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw Error();
  return value as Progress;
}

function sum(entries: number[]) {
  return entries.reduce((a, b) => a + b, 0);
}
export function mergeProgress(current: Progress, incoming: unknown) {
  const data = object(incoming),
    result: Progress = { ...current };
  for (const [key, value] of Object.entries(data)) {
    if (!keys.includes(key)) throw Error();
    const old = current[key];
    if (key === "bears") {
      result[key] = Math.max(count(old ?? 0, 18), count(value, 18));
      continue;
    }
    if (key === "donations") {
      const amounts = (v: unknown) => list(v).map((n) => count(n, 99999999));
      const a = amounts(old ?? []),
        b = amounts(value);
      if (b.includes(0)) throw Error();
      result[key] = sum(a) >= sum(b) ? a : b;
      continue;
    }
    const goal = goals.get(key);
    const parse = (v: unknown) =>
      goal === undefined
        ? { entries: v, unknownCount: 0 }
        : typeof v === "number"
          ? { entries: [], unknownCount: v }
          : object(v);
    const a = parse(old ?? (goal === undefined ? [] : 0)),
      b = parse(value);
    const left = list(a["entries"]),
      right = list(b["entries"]);
    const entries = [...new Set([...left, ...right])];
    const allowed = new Set<unknown>(lists[key]);
    if (entries.some((x) => !allowed.has(x))) throw Error();
    if (goal === undefined) result[key] = entries;
    else {
      const total = Math.max(
        left.length + count(a["unknownCount"], goal),
        right.length + count(b["unknownCount"], goal),
      );
      result[key] = {
        entries,
        unknownCount: Math.max(0, total - entries.length),
      };
    }
  }
  return result;
}
const storageKey = (id: string) => "rdr-" + id + "-v1";
export function readProgress() {
  const raw: Progress = {};
  for (const id of keys) {
    const stored = progressStore.getItem(storageKey(id));
    if (stored === null) continue;
    const value = JSON.parse(stored);
    raw[id] = id === "online" ? value.done : value;
  }
  return mergeProgress({}, raw);
}
export function writeProgress(data: Progress) {
  for (const [id, value] of Object.entries(mergeProgress({}, data))) {
    const key = storageKey(id);
    const saved =
      id === "online"
        ? {
            ...JSON.parse(progressStore.getItem(key) ?? '{"topics":[]}'),
            done: value,
          }
        : value;
    progressStore.setItem(key, JSON.stringify(saved));
  }
}
