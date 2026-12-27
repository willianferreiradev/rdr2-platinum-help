import { Component, Input } from "@angular/core";
import animals from "./animals.json";
import { rows } from "./missions";

const ids = new Set(rows.map((m) => m.id));
const actions = new Set(
  animals.flatMap((a) => a.actions.map((k) => a.id + "-" + k)),
);
export function validate(input: unknown) {
  if (!input || typeof input !== "object") throw Error();
  const { format, gold, marks, lang, expanded } = input as Record<
    string,
    unknown
  >;
  if (
    format !== "rdr2-platinum-help/v1" ||
    !Array.isArray(gold) ||
    !Array.isArray(marks) ||
    !gold.every((x) => ids.has(x)) ||
    !marks.every((x) => actions.has(x)) ||
    (lang !== "pt" && lang !== "en") ||
    typeof expanded !== "boolean"
  )
    throw Error();
  return {
    format,
    gold: [...new Set<string>(gold)],
    marks: [...new Set<string>(marks)],
    lang,
    expanded,
  };
}
@Component({
  selector: "guide-backup",
  template: ` <details>
    <summary>{{ en ? "My progress" : "Meu progresso" }}</summary>
    <p>
      {{
        en
          ? "Saved in this browser. Export before switching devices or clearing browser data."
          : "Salvo neste navegador. Exporte antes de trocar de dispositivo ou limpar os dados do site."
      }}
    </p>
    <button (click)="download()">
      {{ en ? "Export JSON" : "Exportar JSON" }}
    </button>
    <button (click)="file.click()">
      {{ en ? "Import JSON" : "Importar JSON" }}
    </button>
    <input
      hidden
      [attr.aria-label]="en ? 'Backup file' : 'Arquivo de backup'"
      #file
      type="file"
      accept=".json,application/json"
      (change)="read(file)"
    />
    @if (pending; as data) {
      <p role="status">
        {{ data.gold.length }} {{ en ? "gold medals" : "ouros" }} ·
        {{ data.marks.length }}
        {{ en ? "animal checks" : "marcações de animais" }}.
        {{
          en
            ? "Keep existing checks and restore language and view?"
            : "Manter as marcações atuais, adicionar as do arquivo e restaurar idioma e visualização?"
        }}
      </p>
      <button (click)="apply()">{{ en ? "Merge" : "Combinar" }}</button>
      <button (click)="pending = null">{{ en ? "Cancel" : "Cancelar" }}</button>
    }
    @if (error) {
      <p role="alert">
        {{
          en
            ? "Check the backup file and browser storage."
            : "Confira o arquivo de backup e o armazenamento do navegador."
        }}
      </p>
    }
  </details>`,
  styles: ["button{float:none;margin:4px 10px 4px 0}"],
})
export class Backup {
  @Input() en = false;
  pending: ReturnType<typeof validate> | null = null;
  error = false;
  current() {
    return validate({
      format: "rdr2-platinum-help/v1",
      gold: JSON.parse(localStorage.getItem("rdr-gold-v1") ?? "[]"),
      marks: JSON.parse(localStorage.getItem("rdr-fauna-v1") ?? "[]"),
      lang: this.en ? "en" : "pt",
      expanded: localStorage.getItem("rdr-expanded") === "true",
    });
  }
  download() {
    try {
      this.error = false;
      const link = document.createElement("a");
      link.download = "rdr2-" + new Date().toISOString().slice(0, 10) + ".json";
      const url = URL.createObjectURL(
        new Blob([JSON.stringify(this.current())], {
          type: "application/json",
        }),
      );
      link.href = url;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch {
      this.error = true;
    }
  }
  async read(input: HTMLInputElement) {
    const file = input.files?.[0];
    input.value = "";
    this.pending = null;
    this.error = false;
    if (!file) return;
    try {
      if (file.size > 100000) throw Error();
      this.pending = validate(JSON.parse(await file.text()));
    } catch {
      this.error = true;
    }
  }
  apply() {
    if (!this.pending) return;
    try {
      const data = this.pending,
        old = this.current();
      const merged = validate({
        ...data,
        gold: old.gold.concat(data.gold),
        marks: old.marks.concat(data.marks),
      });
      localStorage.setItem("rdr-fauna-v1", JSON.stringify(merged.marks));
      localStorage.setItem("rdr-gold-v1", JSON.stringify(merged.gold));
      localStorage.setItem("rdr-compendium-lang", merged.lang);
      localStorage.setItem("rdr-expanded", String(merged.expanded));
      location.reload();
    } catch {
      this.error = true;
    }
  }
}
