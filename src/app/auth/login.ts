import { Component, inject, Input, signal } from "@angular/core";

import type { Language } from "@services/language.service";
import { loginCopy } from "./copy";
import { Session } from "./session";

@Component({
  selector: "guide-login",
  templateUrl: "./login.html",
  styleUrl: "./login.scss",
})
export class Login {
  @Input({ required: true }) lang: Language = "pt";
  register = false;
  readonly session = inject(Session);
  busy = signal(false);
  notice = signal<"sent" | "failure" | "mismatch" | null>(null);

  get copy() {
    return loginCopy[this.lang];
  }

  open(dialog: HTMLDialogElement) {
    this.register = false;
    this.notice.set(null);
    dialog.showModal();
  }

  async submit(
    action: "google" | "logout" | "register" | "login",
    form?: HTMLFormElement,
  ) {
    if (this.busy() || !this.session.ready()) return;
    const fields = form ? new FormData(form) : null;
    const password = String(fields?.get("password") ?? "");
    if (action === "register" && password !== fields?.get("confirm")) {
      this.notice.set("mismatch");
      return;
    }
    this.busy.set(true);
    this.notice.set(null);
    try {
      const sent = await this.session.run(
        action,
        String(fields?.get("email") ?? "").trim(),
        password,
      );
      form?.reset();
      if (sent) {
        this.register = false;
        this.notice.set("sent");
      }
    } catch {
      this.notice.set("failure");
    } finally {
      this.busy.set(false);
    }
  }
}
