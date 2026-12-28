import { afterEach, expect, it } from "vitest";

import { Donations } from "./donations";

const key = "rdr-donations-v1";
afterEach(() => localStorage.removeItem(key));
it("tracks cents, restores contributions and undoes the last entry", () => {
  const guide = new Donations();
  guide.add("249,90");
  guide.add("0.10");
  expect(guide.total).toBe(guide.goal);
  const restored = new Donations();
  expect(restored.total).toBe(25000);
  restored.undo();
  expect(new Donations().total).toBe(24990);
});
it("rejects invalid amounts without changing progress", () => {
  const guide = new Donations();
  for (const value of ["", "-1", "0", "0,001", "1e3", "3,5.5"])
    expect(guide.add(value)).toBe(false);
  expect(guide.total).toBe(0);
});
it("rejects broken saved entries", () => {
  localStorage.setItem(key, "[12,-1]");
  expect(new Donations().error).toBe(true);
});
