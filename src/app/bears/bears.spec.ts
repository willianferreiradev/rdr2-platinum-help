import { afterEach, expect, it } from "vitest";

import { Bears } from "./bears";

const key = "rdr-bears-v1";
afterEach(() => localStorage.removeItem(key));
it("keeps the counter within the trophy range and saves corrections", () => {
  const guide = new Bears();
  guide.change(-1);
  expect(guide.count).toBe(0);
  for (let i = 0; i < 20; i++) guide.change(1);
  expect(new Bears().count).toBe(18);
  guide.change(-1);
  expect(new Bears().count).toBe(17);
});
it("ignores invalid saved progress", () => {
  for (const value of ["-1", "19", "0.5", "invalid"]) {
    localStorage.setItem(key, value);
    const guide = new Bears();
    expect(guide.error).toBe(true);
    expect(guide.count).toBe(0);
  }
});
