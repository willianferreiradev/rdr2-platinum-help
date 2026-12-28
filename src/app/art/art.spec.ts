import { afterEach, expect, it } from "vitest";

import { Art } from "./art";

const key = "rdr-art-v1";
afterEach(() => localStorage.removeItem(key));
it("tracks 19 animals, 5 mailings, 3 setup steps and 6 hiding places", () => {
  const art = new Art();
  expect(art.groups.map((group) => group.items.length)).toEqual([
    3, 4, 5, 6, 6, 3, 6,
  ]);
  expect(art.ids.size).toBe(33);
});
it("restores valid progress, filters completed steps and allows corrections", () => {
  localStorage.setItem(key, '["rabbit","rabbit","invalid"]');
  const art = new Art();
  expect(art.done.size).toBe(1);
  art.pending = true;
  expect(art.visible(art.groups[0].items)).toHaveLength(2);
  art.toggle("rabbit");
  art.toggle("shann");
  expect([...new Art().done]).toEqual(["shann"]);
});
