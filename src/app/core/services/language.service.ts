import { DOCUMENT } from "@angular/common";
import { inject, Injectable } from "@angular/core";

import { TranslateService } from "@ngx-translate/core";

import en from "@i18n/en.json";
import es from "@i18n/es.json";
import pt from "@i18n/pt.json";

export type Language = "pt" | "en" | "es";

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
    this.translate.setTranslation("es", es);
    try {
      const saved = localStorage.getItem(this.key);
      if (saved === "en" || saved === "es") this.current = saved;
    } catch {
      this.error = true;
    }
    this.activate(this.current);
  }

  private activate(language: Language) {
    this.current = language;
    this.translate.use(language);
    this.document.documentElement.lang = language === "pt" ? "pt-BR" : language;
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
