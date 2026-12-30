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
it("wraps pages and restores the selected entry after leaving a record", () => {
  const t = new Tracker();
  t.category = trackerFor("#/compendium/horses/19")!;
  t.route = "#/compendium/horses/19";
  expect(t.current.en).toBe("Turkoman");
  t.route = t.base;
  expect(t.samples[t.index].en).toBe("Turkoman");
  t.turn(1);
  expect(t.page).toBe(0);
  expect(t.samples).toHaveLength(15);
  t.turn(-1);
  expect(t.samples).toHaveLength(4);
});

it("keeps each fish illustration attached to its species after filtering", () => {
  const t = new Tracker();
  t.category = trackerFor("#/compendium/fish")!;
  const positions = t.samples.map((row) => row.fishPosition);
  expect(positions.every(Boolean)).toBe(true);
  expect(new Set(positions).size).toBe(15);
  t.query = "sockeye";
  expect(t.visible[0].fishPosition).toBe(positions[14]);
  expect(t.visible[1].fishPosition).toBeTruthy();
  expect(t.entries[17].en).toBe("Legendary Bullhead Catfish");
  expect(t.entries[16].pt).toBe("Lúcio-Negro Lendário");
  expect(
    t.entries.slice(15).every((row) => row.legendary && row.fishPosition),
  ).toBe(true);
});

it.each([
  ["gear", 69],
  ["horses", 19],
  ["plants", 43],
  ["herbalist", 43],
] as const)(
  "maps individual artwork in %s across languages",
  (id, expected) => {
    const tracker = new Tracker();
    tracker.category = trackerFor("#/compendium/" + id)!;
    const paths = tracker.entries
      .map((row) => tracker.iconFor(id, row))
      .filter((path) => path.endsWith(".png"));
    expect(new Set(paths).size).toBe(expected);
    for (const row of tracker.entries) expect(row.es).toBeTruthy();
  },
);
