import { expect, it } from "vitest";

import { canonicalRoute } from "./routes";

it.each([
  ["#/missoes", "#/missions"],
  ["#/compendio", "#/compendium"],
  ["#/compendio/animais", "#/compendium/animals"],
  ["#/compendio/animais/178?q=test", "#/compendium/animals/178?q=test"],
])("preserves legacy link %s", (old, current) => {
  expect(canonicalRoute(old)).toBe(current);
  expect(canonicalRoute(current)).toBe(current);
});
