import { beforeEach, describe, expect, it, vi } from "vitest";

import { Compendium } from "@app/compendium/compendium";
import { MissionList } from "@app/missions/mission-list";
import { Backup } from "./backup";
import { mergeProgress, readProgress, writeProgress } from "./progress";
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
    ).toEqual({
      format: "rdr2-platinum-help/v2",
      gold: valid.gold,
      marks: valid.marks,
      progress: {},
    });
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
it("exports only progress and merges without replacing local conversations", () => {
  localStorage.setItem(
    "rdr-online-v1",
    JSON.stringify({ done: ["mvp"], topics: [{ message: "secret" }] }),
  );
  localStorage.setItem("rdr-guest-v1", "alias");
  localStorage.setItem("rdr-compendium-gear-v1", "2");
  localStorage.setItem("rdr-donations-v1", "[50,50]");
  localStorage.setItem("rdr-camps-v1", "[2]");
  const data = validate(JSON.parse(JSON.stringify(new Backup().current())));
  expect(data.progress).toEqual({
    online: ["mvp"],
    "compendium-gear": { entries: [], unknownCount: 2 },
    donations: [50, 50],
    camps: [2],
  });
  localStorage.setItem(
    "rdr-online-v1",
    JSON.stringify({ done: [], topics: ["local"] }),
  );
  writeProgress(mergeProgress({ camps: [3], donations: [125] }, data.progress));
  expect(JSON.parse(localStorage.getItem("rdr-online-v1")!)).toEqual({
    done: ["mvp"],
    topics: ["local"],
  });
  expect(readProgress()).toMatchObject({ camps: [3, 2], donations: [125] });
  expect(() => mergeProgress({}, { online: { topics: [] } })).toThrow();
});
