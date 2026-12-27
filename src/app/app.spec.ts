import { App } from "./app";
import { beforeEach, describe, expect, it, vi } from "vitest";

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});
it("restores language", () => {
  new App().changeLanguage("en");
  expect(new App().lang).toBe("en");
});
