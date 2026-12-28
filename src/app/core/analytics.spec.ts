import { expect, it } from "vitest";

import { pagePath } from "./analytics";

it("reports guide pages without query strings or animal identifiers", () => {
  expect(pagePath("")).toBe("/");
  expect(pagePath("#/missions?q=test")).toBe("/missions");
  expect(pagePath("#/compendium/animals/12")).toBe(
    "/compendium/animals/detail",
  );
  expect(pagePath("#/unknown")).toBeNull();
});
