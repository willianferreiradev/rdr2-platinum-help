import animals from "@app/compendium/animals.json";
import { rows } from "@app/missions/missions";
import { mergeProgress } from "./progress";

const ids = new Set(rows.map((m) => m.id));
const actions = new Set(
  animals.flatMap((a) => a.actions.map((k) => a.id + "-" + k)),
);
export function validateBackup(input: unknown) {
  if (!input || typeof input !== "object") throw Error();
  const { format, gold, marks, lang, expanded } = input as Record<
    string,
    unknown
  >;
  if (
    (format !== "rdr2-platinum-help/v1" &&
      format !== "rdr2-platinum-help/v2") ||
    !Array.isArray(gold) ||
    !Array.isArray(marks) ||
    !gold.every((x) => ids.has(x)) ||
    !marks.every((x) => actions.has(x)) ||
    (format === "rdr2-platinum-help/v1" &&
      ((lang !== "pt" && lang !== "en" && lang !== "es") ||
        typeof expanded !== "boolean"))
  )
    throw Error();
  return {
    progress:
      format === "rdr2-platinum-help/v2"
        ? mergeProgress({}, (input as Record<string, unknown>)["progress"])
        : {},
    format: "rdr2-platinum-help/v2",
    gold: [...new Set<string>(gold)],
    marks: [...new Set<string>(marks)],
  };
}
