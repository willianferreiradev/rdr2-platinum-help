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
