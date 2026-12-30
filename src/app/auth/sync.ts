import { signal } from "@angular/core";

import type { SupabaseClient } from "@supabase/supabase-js";

import {
  combine,
  saveSnapshot,
  type Snapshot,
  snapshot,
} from "@app/backup/snapshot";
import { validateBackup } from "@app/backup/validate-backup";
import { progressStore, viewVersion } from "@core/progress-store";

const equal = (a: unknown, b: unknown) =>
  JSON.stringify(a) === JSON.stringify(b);
function checked<T>(base: T[], local: T[], remote: T[]) {
  const included = new Set(local),
    previous = new Set(base);
  return [
    ...new Set([
      ...remote.filter((x) => !previous.has(x) || included.has(x)),
      ...local.filter((x) => !previous.has(x)),
    ]),
  ];
}
export function reconcile(
  base: Snapshot | null,
  local: Snapshot,
  remote: Snapshot,
) {
  if (!base) return combine(local, remote);
  const result = combine(local, remote);
  result.gold = checked(base.gold, local.gold, remote.gold);
  result.marks = checked(base.marks, local.marks, remote.marks);
  for (const key of Object.keys(result.progress)) {
    const a = base.progress[key],
      b = local.progress[key],
      c = remote.progress[key];
    if (equal(a, b) && c !== undefined) result.progress[key] = c;
    else if (equal(a, c) && b !== undefined) result.progress[key] = b;
    else if (Array.isArray(b) && Array.isArray(c) && key !== "donations")
      result.progress[key] = checked(Array.isArray(a) ? a : [], b, c);
    else if (
      b &&
      c &&
      typeof b === "object" &&
      "entries" in b &&
      typeof c === "object" &&
      "entries" in c &&
      Array.isArray(b.entries) &&
      Array.isArray(c.entries)
    ) {
      const before =
        a && typeof a === "object" && "entries" in a && Array.isArray(a.entries)
          ? a.entries
          : [];
      result.progress[key] = {
        ...Object(result.progress[key]),
        entries: checked(before, b.entries, c.entries),
      };
    }
  }
  return validateBackup(result);
}
export class ProgressSync {
  readonly status = signal<"saving" | "saved" | "pending">("pending");
  private timer?: number;
  private generation = 0;
  private writing = false;
  private client?: SupabaseClient;
  private active = false;

  constructor() {
    progressStore.changed = () => {
      if (!this.writing) this.schedule();
    };
    window.addEventListener("online", () => this.schedule());
    window.addEventListener("focus", () => this.schedule());
  }

  account(client: SupabaseClient, id: string) {
    if (progressStore.owner === id) return;
    this.client = client;
    this.generation++;
    clearTimeout(this.timer);
    const ownerKey = "rdr-first-owner";
    try {
      const guest =
        !progressStore.owner && id && !localStorage.getItem(ownerKey)
          ? snapshot()
          : null;
      progressStore.owner = id;
      if (guest) {
        this.write(combine(snapshot(), guest));
        localStorage.setItem(ownerKey, id);
      }
      this.schedule();
    } catch {
      progressStore.owner = id;
      this.status.set("pending");
    }
    viewVersion.update((v) => v + 1);
  }

  private write(data: Snapshot) {
    this.writing = true;
    try {
      saveSnapshot(data);
    } finally {
      this.writing = false;
    }
  }

  schedule(delay = 350) {
    if (!progressStore.owner) return;
    this.status.set(delay > 1000 ? "pending" : "saving");
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => void this.sync(), delay);
  }

  private async sync() {
    const id = progressStore.owner,
      client = this.client,
      generation = this.generation;
    if (!id || !client) return;
    if (this.active) {
      this.schedule();
      return;
    }
    this.active = true;
    try {
      const key = progressStore.key("base");
      const cached = localStorage.getItem(key);
      const base = cached ? validateBackup(JSON.parse(cached)) : null;
      const { data, error } = await client
        .from("guide_progress")
        .select("payload,revision")
        .eq("user_id", id)
        .maybeSingle();
      if (generation !== this.generation) return;
      if (error) throw error;
      const local = snapshot();
      const remote = data ? validateBackup(data.payload) : null;
      const payload = remote ? reconcile(base, local, remote) : local;
      if (!equal(remote, payload)) {
        const row = { user_id: id, revision: crypto.randomUUID(), payload };
        const table = client.from("guide_progress");
        const query = data
          ? table.update(row).eq("user_id", id).eq("revision", data.revision)
          : table.insert(row);
        const saved = await query.select("revision").maybeSingle();
        if (generation !== this.generation) return;
        if (saved.error || !saved.data) throw Error();
      }
      const current = snapshot();
      const latest = reconcile(local, current, payload);
      if (!equal(current, latest)) {
        this.write(latest);
        viewVersion.update((v) => v + 1);
      }
      localStorage.setItem(key, JSON.stringify(payload));
      if (!equal(latest, payload)) this.schedule();
      else this.status.set("saved");
    } catch {
      if (generation === this.generation) this.schedule(15000);
    } finally {
      this.active = false;
    }
  }
}
