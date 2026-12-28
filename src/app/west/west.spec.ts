import { afterEach, expect, it } from "vitest";

import { West } from "./west";

const key = "rdr-west-v1";
afterEach(() => localStorage.removeItem(key));
it("tracks 35 distinct requirements across five categories", () => {
  const guide = new West();
  expect(guide.sections.map((section) => section.items.length)).toEqual([
    6, 10, 7, 3, 9,
  ]);
  expect(guide.total).toBe(35);
});
it("restores valid entries once and saves corrections", () => {
  localStorage.setItem(key, JSON.stringify(["story", "story", "unknown"]));
  const guide = new West();
  expect(guide.done.size).toBe(1);
  expect(guide.count(guide.sections[0])).toBe(1);
  guide.toggle("story");
  guide.toggle("bond");
  expect([...new West().done]).toEqual(["bond"]);
});
it("recovers from unreadable local progress", () => {
  localStorage.setItem(key, "{");
  const guide = new West();
  expect(guide.error).toBe(true);
  guide.toggle("story");
  expect(guide.error).toBe(false);
  expect(new West().done.has("story")).toBe(true);
});
