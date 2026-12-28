import { beforeEach, describe, expect, it, vi } from "vitest";

import { Compendium } from "@app/compendium/compendium";
import { MissionList } from "@app/missions/mission-list";
import { Backup } from "./backup";
import { validateBackup as validate } from "./validate-backup";

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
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
    new MissionList().toggle("1");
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
