import { TestBed } from "@angular/core/testing";

import { provideTranslateService } from "@ngx-translate/core";
import axe from "axe-core";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { App } from "./app";

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  localStorage.clear();
  TestBed.configureTestingModule({
    imports: [App],
    providers: [provideTranslateService()],
  });
});
for (const route of [
  "#/",
  "#/online",
  "#/missions",
  "#/homesteads",
  "#/graves",
  "#/art",
  "#/west",
  "#/donations",
  "#/bears",
  "#/camps",
  "#/honor",
  "#/compendium",
  "#/compendium/plants",
  "#/compendium/herbalist",
  "#/compendium/gear",
  "#/compendium/cards",
  "#/compendium/fish",
  "#/compendium/fish/16",
  "#/compendium/gangs",
  "#/compendium/horses",
  "#/compendium/weapons",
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
      expect(
        root.querySelectorAll("header .guide-header__brand[href='#/']"),
      ).toHaveLength(1);
      expect(root.querySelector("header .back-bar")).toBeNull();
      if (back) expect(back.closest("main")).not.toBeNull();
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
    60000,
  );
}
afterEach(() => vi.restoreAllMocks());
