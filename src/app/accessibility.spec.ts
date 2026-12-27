import { TestBed } from "@angular/core/testing";
import { it, expect, beforeEach, vi, afterEach } from "vitest";
import axe from "axe-core";
import { App } from "./app";
beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  localStorage.clear();
  TestBed.configureTestingModule({ imports: [App] });
});
for (const route of [
  "#/",
  "#/missions",
  "#/compendium",
  "#/compendium/animals",
  "#/compendium/animals/51",
]) {
  it(
    "checks accessible structure for " + route,
    async () => {
      const fixture = TestBed.createComponent(App);
      fixture.componentInstance.page = route;
      fixture.detectChanges();
      const root: HTMLElement = fixture.nativeElement;
      const back = root.querySelector<HTMLButtonElement>(".back-bar button");
      if (route === "#/") expect(back).toBeNull();
      else expect(back?.textContent?.trim()).toBe("Voltar");
      root.querySelectorAll("details").forEach((item) => (item.open = true));
      root.querySelector<HTMLButtonElement>(".view")?.click();
      fixture.detectChanges();
      expect(root.querySelectorAll("main")).toHaveLength(1);
      expect(root.querySelectorAll("h1")).toHaveLength(1);
      if (route.endsWith("/animals"))
        expect(root.querySelectorAll("animal-checks[role=group]")).toHaveLength(
          15,
        );
      // jsdom does not render pixels. Contrast needs a real browser.
      const result = await axe.run(root, {
        rules: { "color-contrast": { enabled: false } },
      });
      expect(result.violations.map((v) => [v.id, v.nodes[0].target])).toEqual(
        [],
      );
    },
    20000,
  );
}
afterEach(() => vi.restoreAllMocks());
