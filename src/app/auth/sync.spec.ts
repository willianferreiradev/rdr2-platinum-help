import type { SupabaseClient } from "@supabase/supabase-js";
import { expect, it } from "vitest";

import { snapshot } from "@app/backup/snapshot";
import { progressStore } from "@core/progress-store";
import { ProgressSync, reconcile } from "./sync";

const state = (gold: string[], bears: number) => ({
  format: "rdr2-platinum-help/v2",
  gold,
  marks: [],
  progress: { bears },
});
it("merges first login without doubling counters", () => {
  expect(reconcile(null, state(["1"], 2), state(["2"], 4))).toEqual(
    state(["1", "2"], 4),
  );
});
it("honors removals and concurrent additions", () => {
  expect(
    reconcile(state(["1"], 4), state([], 3), state(["1", "2"], 4)),
  ).toEqual(state(["2"], 3));
});

it("keeps guest discussions local and separates accounts", () => {
  localStorage.clear();
  const sync = new ProgressSync();
  const client = {} as SupabaseClient;
  try {
    progressStore.setItem("rdr-gold-v1", '["1"]');
    progressStore.setItem(
      "rdr-online-v1",
      JSON.stringify({ done: ["mvp"], topics: ["private"] }),
    );
    sync.account(client, "a");
    expect(snapshot().gold).toEqual(["1"]);
    expect(JSON.stringify(snapshot())).not.toContain("private");
    progressStore.setItem("rdr-gold-v1", '["1","2"]');
    sync.account(client, "");
    expect(snapshot().gold).toEqual(["1"]);
    sync.account(client, "b");
    expect(snapshot().gold).toEqual([]);
    expect(snapshot().progress["online"]).toEqual([]);
    sync.account(client, "a");
    expect(snapshot().gold).toEqual(["1", "2"]);
  } finally {
    sync.account(client, "");
    localStorage.clear();
  }
});
