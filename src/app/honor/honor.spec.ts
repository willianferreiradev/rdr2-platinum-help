import { beforeEach, expect, it } from "vitest";

import { Honor } from "./honor";

beforeEach(() => localStorage.clear());
it("filters both languages and restores only completed groups", () => {
  const h = new Honor();
  expect(h.visible.length).toBe(16);
  h.chapter = 6;
  h.query = "absolvicao";
  expect(h.visible.map((x) => x.id)).toEqual(["edith"]);
  h.query = "seek absolution";
  h.toggle(h.visible[0].id);
  h.pending = true;
  expect(h.visible).toHaveLength(0);
  const next = new Honor();
  expect([...next.done]).toEqual(["edith"]);
  next.toggle("edith");
  expect(new Honor().done.size).toBe(0);
});
