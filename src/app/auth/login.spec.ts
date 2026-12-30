import { TestBed } from "@angular/core/testing";

import { expect, it, vi } from "vitest";

import { Login } from "./login";

it.each([
  ["pt", "Sincronizar"],
  ["en", "Sync"],
  ["es", "Sincronizar"],
] as const)("switches login and registration in %s", (lang, label) => {
  const fixture = TestBed.createComponent(Login);
  fixture.componentRef.setInput("lang", lang);
  fixture.detectChanges();
  const root: HTMLElement = fixture.nativeElement;
  const trigger = root.querySelector<HTMLButtonElement>(".sync")!;
  const dialog = root.querySelector("dialog")!;
  dialog.showModal = vi.fn();
  dialog.close = vi.fn();
  expect(trigger.textContent?.trim()).toBe(label);
  trigger.click();
  expect(dialog.showModal).toHaveBeenCalledOnce();
  const methods = dialog.querySelectorAll<HTMLButtonElement>(".method");
  methods[0].click();
  fixture.detectChanges();
  expect(dialog.querySelector("[role=status]")?.textContent?.trim()).toBe(
    fixture.componentInstance.copy.unavailable,
  );
  expect(dialog.querySelectorAll("input:not([hidden])")).toHaveLength(2);
  methods[1].click();
  fixture.detectChanges();
  expect(dialog.querySelectorAll("input:not([hidden])")).toHaveLength(3);
  expect(dialog.querySelector("input[name=confirm]")).toBeTruthy();
  dialog.querySelector<HTMLButtonElement>(".close")!.click();
  expect(dialog.close).toHaveBeenCalledOnce();
  trigger.click();
  fixture.detectChanges();
  expect(dialog.querySelectorAll("input:not([hidden])")).toHaveLength(2);
});
