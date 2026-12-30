import { progressStore } from "@core/progress-store";
import { mergeProgress, readProgress, writeProgress } from "./progress";
import { validateBackup } from "./validate-backup";

export function snapshot() {
  return validateBackup({
    progress: readProgress(),
    format: "rdr2-platinum-help/v2",
    gold: JSON.parse(progressStore.getItem("rdr-gold-v1") ?? "[]"),
    marks: JSON.parse(progressStore.getItem("rdr-fauna-v1") ?? "[]"),
  });
}
export type Snapshot = ReturnType<typeof snapshot>;
export function saveSnapshot(data: Snapshot) {
  progressStore.setItem("rdr-fauna-v1", JSON.stringify(data.marks));
  progressStore.setItem("rdr-gold-v1", JSON.stringify(data.gold));
  writeProgress(data.progress);
}
export function combine(a: Snapshot, b: Snapshot): Snapshot {
  return {
    ...a,
    gold: [...new Set([...a.gold, ...b.gold])],
    marks: [...new Set([...a.marks, ...b.marks])],
    progress: mergeProgress(a.progress, b.progress),
  };
}
