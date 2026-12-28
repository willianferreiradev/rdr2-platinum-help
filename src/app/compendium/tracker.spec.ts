import { expect, it } from "vitest";

import { trackerFor } from "./categories";
import { Tracker } from "./tracker";

it("keeps Herbalist 9 independent of earlier plant discoveries", () => {
  localStorage.clear();
  const t = new Tracker();
  t.category = trackerFor("#/compendium/plants")!;
  expect(new Set(t.plants.map((p) => p[1])).size).toBe(43);
  for (const [, id] of t.plants.slice(0, 20)) t.toggle(id);
  expect(t.count).toBe(t.item.goal);
  t.category = trackerFor("#/compendium/herbalist")!;
  expect(t.count).toBe(0);
  t.toggle(t.plants[0][1]);
  t.category = trackerFor("#/compendium/plants")!;
  expect(t.count).toBe(20);
  t.category = trackerFor("#/compendium/herbalist")!;
  expect(t.count).toBe(1);
});
it("bounds and restores separate counters", () => {
  localStorage.clear();
  const t = new Tracker();
  t.category = trackerFor("#/compendium/gear")!;
  t.change(11);
  expect(t.count).toBe(10);
  t.category = trackerFor("#/compendium/fish")!;
  t.change(-1);
  expect(t.count).toBe(0);
  t.category = trackerFor("#/compendium/gear")!;
  expect(t.count).toBe(10);
});
it.each([
  ["gear", 79],
  ["horses", 19],
  ["fish", 30],
  ["gangs", 6],
  ["weapons", 63],
  ["cards", 144],
] as const)("has unique entries for %s", (id, size) => {
  const t = new Tracker();
  t.category = trackerFor("#/compendium/" + id)!;
  expect(new Set(t.entries.map((row) => row.en)).size).toBe(size);
});
it("identifies anonymous records without double counting across languages", () => {
  localStorage.clear();
  localStorage.setItem("rdr-compendium-gear-v1", "2");
  const t = new Tracker();
  t.category = trackerFor("#/compendium/gear")!;
  t.query = "prismaticos";
  expect(t.visible[0].en).toBe("Binoculars");
  t.toggle("Binoculars");
  t.pending = true;
  expect(t.visible).toHaveLength(0);
  t.category = trackerFor("#/compendium/gear")!;
  expect(t.count).toBe(2);
  expect(t.done.has("Binoculars")).toBe(true);
  expect(t.unknownCount).toBe(1);
});
it("requires a matching card set", () => {
  localStorage.clear();
  const t = new Tracker();
  t.category = trackerFor("#/compendium/cards")!;
  for (const row of t.entries.slice(1, 13)) t.toggle(row.en);
  expect(t.progress).toBe(11);
  t.toggle(t.entries[0].en);
  expect(t.progress).toBe(12);
});
