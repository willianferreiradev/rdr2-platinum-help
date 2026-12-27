import { beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./app";
import { Backup, validate } from "./backup";
import { Compendium } from "./compendium";
import animals from "./animals.json";
import { filterMissions, rows, difficultyLabels } from "./missions";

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
    const app = new App();
    app.toggle("1");
    expect(new App().gold.has("1")).toBe(true);
    app.toggle("1");
    expect(new App().gold.size).toBe(0);
  });
  it("reports failed writes", () => {
    const app = new App();
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw Error();
    });
    app.toggle("1");
    expect(app.error).toBeTruthy();
  });
  it("restores language", () => {
    new App().changeLanguage("en");
    expect(new App().lang).toBe("en");
  });
});
describe("Compendium", () => {
  it("paginates all animals exactly once and wraps in both directions", () => {
    const c = new Compendium(),
      ids: number[] = [];
    for (let i = 0; i < c.pageCount; i++) {
      ids.push(...c.samples.map((a) => a.id));
      c.turn(1);
    }
    expect(ids).toEqual(Array.from({ length: 178 }, (_, i) => i + 1));
    expect(c.page).toBe(0);
    c.turn(-1);
    expect(c.samples.length).toBe(13);
  });
  it("opens valid entries only", () => {
    const c = new Compendium();
    c.route = "#/compendium/animals/178";
    expect(c.current.id).toBe(178);
    for (const id of ["0", "-1", "179", "1.5", "a"]) {
      c.route = "#/compendium/animals/" + id;
      expect(c.detail).toBe(false);
    }
  });
  it("counts only applicable actions", () => {
    const c = new Compendium();
    c.toggle("1-study");
    c.toggle("51-study");
    expect(c.percent(animals[0])).toBe(25);
    expect(c.percent(animals[50])).toBe(100);
    c.switchView();
    expect(new Compendium().expanded).toBe(true);
    expect(new Compendium().percent(animals[0])).toBe(25);
    c.toggle("1-study");
    expect(c.percent(animals[0])).toBe(0);
  });
  it("keeps Guarma exceptions separate from other island wildlife", () => {
    const c = new Compendium();
    expect(c.guarma.size).toBe(8);
    expect(c.guarma.has(124)).toBe(true);
    expect(c.guarma.has(35)).toBe(false);
  });
  it("moves from keyboard focus even when the pointer highlights a different tile", () => {
    const c = new Compendium();
    c.index = 2;
    const grid = document.createElement("div");
    grid.innerHTML = "<button>A</button><button>B</button><button>C</button>";
    document.body.append(grid);
    try {
      grid.onkeydown = (e) => c.move(e);
      grid
        .querySelector("button")!
        .dispatchEvent(
          new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
        );
      expect(document.activeElement).toBe(grid.children[1]);
    } finally {
      grid.remove();
    }
  });
});
describe("Backup", () => {
  const valid = {
    format: "rdr2-platinum-help/v1",
    gold: ["1"],
    marks: ["51-study"],
    expanded: false,
    lang: "pt",
  };
  it("round trips saved data", () => {
    new App().toggle("1");
    new Compendium().toggle("51-study");
    expect(
      validate(JSON.parse(JSON.stringify(new Backup().current()))),
    ).toEqual(valid);
  });
  it("deduplicates entries", () =>
    expect(validate({ ...valid, gold: ["1", "1"] }).gold).toEqual(["1"]));
  it.each([
    { marks: ["51-skin"] },
    { gold: ["900"] },
    { format: "other" },
    { lang: "fr" },
    { expanded: 1 },
    { gold: null },
  ])("rejects %j", (change) =>
    expect(() => validate({ ...valid, ...change })).toThrow(),
  );
});
