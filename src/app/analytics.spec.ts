import { expect, it } from "vitest";
import { pagePath } from "./analytics";
it("reports guide pages without query strings or animal identifiers", () => {
  expect(pagePath("")).toBe("/");
  expect(pagePath("#/missoes?q=test")).toBe("/missoes");
  expect(pagePath("#/compendio/animais/12")).toBe("/compendio/animais/ficha");
  expect(pagePath("#/unknown")).toBeNull();
});
