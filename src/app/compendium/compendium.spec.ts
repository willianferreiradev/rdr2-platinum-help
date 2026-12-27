import { Compendium } from "./compendium";
import animals from "./animals.json";
import { beforeEach, describe, expect, it, vi } from "vitest";

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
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
