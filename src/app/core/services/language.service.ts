import { DOCUMENT } from "@angular/common";
import { inject, Injectable } from "@angular/core";

import { TranslateService } from "@ngx-translate/core";

import en from "@i18n/en.json";
import pt from "@i18n/pt.json";

export type Language = "pt" | "en";

@Injectable({ providedIn: "root" })
export class LanguageService {
  private readonly translate = inject(TranslateService);
  private readonly document = inject(DOCUMENT);
  private readonly key = "rdr-compendium-lang";
  current: Language = "pt";
  error = false;

  constructor() {
    this.translate.setTranslation("pt", pt);
    this.translate.setTranslation("en", en);
    try {
      if (localStorage.getItem(this.key) === "en") this.current = "en";
    } catch {
      this.error = true;
    }
    this.activate(this.current);
  }

  private activate(language: Language) {
    this.current = language;
    this.translate.use(language);
    this.document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  }

  change(language: Language) {
    this.activate(language);
    try {
      localStorage.setItem(this.key, language);
      this.error = false;
    } catch {
      this.error = true;
    }
  }

  get title(): string {
    return this.translate.instant("app.title");
  }
}
