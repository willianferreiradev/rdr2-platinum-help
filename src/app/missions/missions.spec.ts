import { beforeEach, describe, expect, it, vi } from "vitest";

import { MissionList } from "./mission-list";
import { difficultyLabels, filterMissions, rows } from "./missions";

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});
describe("Mission guide", () => {
  const filters = { q: "", ch: "", state: "", level: "", sort: "" };
  it("orders all missions by chapter and numeric id", () => {
    const list = filterMissions(filters, new Set());
    expect(list.map((m) => Number(m.id))).toEqual(
      Array.from({ length: 104 }, (_, i) => i + 1),
    );
    expect(list.map((m) => m.ch)).toEqual(list.map((m) => m.ch).sort());
  });
  it("matches both languages without accents or surrounding spaces", () => {
    for (const q of ["  EMPRESTIMOS ", "money lending"])
      expect(
        filterMissions({ ...filters, q }, new Set()).map((m) => m.id),
      ).toEqual(
        rows.filter((m) => m.en.includes("Money Lending")).map((m) => m.id),
      );
  });
  it("combines chapter, progress and difficulty", () => {
    const mission = rows[0];
    const selected = {
      ...filters,
      ch: String(mission.ch),
      state: "Ouro",
      level: mission.level,
    };
    expect(filterMissions(selected, new Set([mission.id]))).toEqual([mission]);
    expect(
      filterMissions({ ...selected, ch: "999" }, new Set([mission.id])),
    ).toEqual([]);
  });
  it("does not mutate the difficulty order", () => {
    const sorted = filterMissions({ ...filters, sort: "easy" }, new Set());
    expect(sorted.map((m) => m.tier)).toEqual(
      sorted.map((m) => m.tier).sort((a, b) => a - b),
    );
    expect([...new Set(sorted.map((m) => m.level))]).toEqual(difficultyLabels);
  });
  it("keeps the PDF order and ratings independent of objective counts", () => {
    const list = filterMissions({ ...filters, recommended: true }, new Set());
    expect(list.map((m) => m.rank)).toEqual(
      Array.from({ length: 70 }, (_, i) => i + 1),
    );
    expect(
      [1, 2, 3].map((t) => list.filter((m) => m.tier === t).length),
    ).toEqual([31, 30, 9]);
    expect(list[0].level).toBe("Fácil");
    expect(list[2].level).toBe("Muito fácil");
    expect(list.some((m) => ["57", "70", "97"].includes(m.id))).toBe(false);
  });
  it("persists and removes medals", () => {
    const app = new MissionList();
    app.toggle("1");
    expect(new MissionList().gold.has("1")).toBe(true);
    app.toggle("1");
    expect(new MissionList().gold.size).toBe(0);
  });
  it("reports failed writes", () => {
    const app = new MissionList();
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw Error();
    });
    app.toggle("1");
    expect(app.error).toBeTruthy();
  });
});
