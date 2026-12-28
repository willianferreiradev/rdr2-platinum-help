import { provideTranslateService } from "@ngx-translate/core";
import { expect, it } from "vitest";

import { Locations } from "./locations";

it("tracks distinct stashes beyond the four required and isolates graves", () => {
  const guide = new Locations();
  guide.mode = "homesteads";
  localStorage.setItem(guide.key, '["Chez Porter","Chez Porter","invalid"]');
  guide.ngOnChanges();
  expect(guide.done.size).toBe(1);
  for (const [name] of guide.places.slice(1, 5)) guide.toggle(name);
  expect(guide.goal).toBe(4);
  guide.mode = "graves";
  localStorage.removeItem(guide.key);
  guide.ngOnChanges();
  expect(guide.done.size).toBe(0);
  expect(guide.places.length).toBe(9);
  guide.mode = "homesteads";
  guide.ngOnChanges();
  expect(guide.done.size).toBe(5);
  guide.toggle("Chez Porter");
  expect(guide.done.size).toBe(4);
  localStorage.removeItem(guide.key);
});

import { TestBed } from "@angular/core/testing";

for (const [mode, total] of [
  ["graves", 9],
  ["homesteads", 7],
] as const) {
  it("keeps " + mode + " photos paired with their place when filtering", () => {
    TestBed.configureTestingModule({ providers: [provideTranslateService()] });
    const fixture = TestBed.createComponent(Locations);
    fixture.componentRef.setInput("lang", "pt");
    fixture.componentRef.setInput("mode", mode);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    const images = () =>
      Array.from(root.querySelectorAll("article img"), (img) =>
        img.getAttribute("src"),
      );
    expect(images()).toEqual(
      Array.from({ length: total }, (_, i) =>
        ["map", "photo"].map(
          (type) => "locations/" + mode + "/" + (i + 1) + "-" + type + ".jpg",
        ),
      ).flat(),
    );
    const guide = fixture.componentInstance;
    guide.pending = true;
    guide.done = new Set([guide.places[0][0]]);
    fixture.detectChanges();
    expect(images()[0]).toBe("locations/" + mode + "/2-map.jpg");
    fixture.destroy();
  });
}
