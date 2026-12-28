import { expect, it } from "vitest";

import { Camps } from "./camps";

it("counts distinct camps, restores progress and allows corrections", () => {
  localStorage.setItem("rdr-camps-v1", "[2,2,5]");
  const guide = new Camps();
  expect([...guide.done]).toEqual([2]);
  guide.toggle(3);
  guide.toggle(4);
  expect(new Camps().done.size).toBe(3);
  guide.toggle(2);
  expect([...new Camps().done]).toEqual([3, 4]);
  localStorage.removeItem("rdr-camps-v1");
});
