import { TestBed } from "@angular/core/testing";

import { provideTranslateService } from "@ngx-translate/core";
import { beforeEach, expect, it } from "vitest";

import en from "@i18n/en.json";
import es from "@i18n/es.json";
import pt from "@i18n/pt.json";
import { App } from "./app";

beforeEach(() => {
  localStorage.clear();
  TestBed.configureTestingModule({
    imports: [App],
    providers: [provideTranslateService()],
  });
});

it("restores language", () => {
  localStorage.setItem("rdr-compendium-lang", "en");
  expect(TestBed.createComponent(App).componentInstance.lang).toBe("en");
});
it("switches text and document language without reloading", () => {
  const fixture = TestBed.createComponent(App);
  fixture.componentInstance.page = "#/";
  fixture.detectChanges();
  const title = fixture.nativeElement.querySelector("h1");
  expect(title.textContent.trim()).toBe("Guia de platina");
  fixture.componentInstance.changeLanguage("en");
  fixture.detectChanges();
  expect(title.textContent.trim()).toBe("Platinum guide");
  expect(document.documentElement.lang).toBe("en");
  expect(localStorage.getItem("rdr-compendium-lang")).toBe("en");
  fixture.componentInstance.changeLanguage("es");
  fixture.detectChanges();
  expect(title.textContent.trim()).toBe("Guía de platino");
  expect(document.documentElement.lang).toBe("es");
  fixture.componentInstance.changeLanguage("pt");
});
it("keeps all catalogs in sync", () => {
  const keys = (catalog: Record<string, object>) =>
    Object.entries(catalog)
      .flatMap(([group, labels]) =>
        Object.keys(labels).map((k) => group + "." + k),
      )
      .sort();
  expect(keys(pt)).toEqual(keys(en));
  expect(keys(pt)).toEqual(keys(es));
});
