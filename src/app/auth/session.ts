import { Injectable, signal } from "@angular/core";

import type { SupabaseClient } from "@supabase/supabase-js";

import { ProgressSync } from "./sync";

@Injectable({ providedIn: "root" })
export class Session {
  readonly sync = new ProgressSync();
  readonly email = signal("");
  readonly ready = signal(false);
  readonly failed = signal(false);
  private client?: SupabaseClient;
  private readonly redirectTo = document.baseURI.split(/[?#]/)[0];

  constructor() {
    if (location.origin === "http://localhost:4291")
      void this.connect("http://127.0.0.1:4292/config");
    else if (location.origin === "https://willianferreiradev.github.io")
      void this.connect(new URL("auth-config.json", document.baseURI).href);
  }

  private async connect(url: string) {
    try {
      const [sdk, response] = await Promise.all([
        import("@supabase/supabase-js"),
        fetch(url, { cache: "no-store" }),
      ]);
      const { key } = await response.json();
      if (!key.startsWith("sb_publishable_")) throw Error();
      const client = sdk.createClient(
        "https://gjgupoecmhsdmxkarjbu.supabase.co",
        key,
        { auth: { flowType: "pkce" } },
      );
      this.client = client;
      client.auth.onAuthStateChange((_, session) => {
        this.email.set(session?.user.email ?? "");
        this.sync.account(client, session?.user.id ?? "");
      });
      const { error } = await client.auth.getSession();
      if (error) throw error;
      this.ready.set(true);
    } catch {
      this.failed.set(true);
    }
  }

  async run(
    action: "google" | "logout" | "register" | "login",
    email = "",
    password = "",
  ) {
    const auth = this.client?.auth;
    if (!auth) throw Error();
    const redirectTo = this.redirectTo;
    if (action === "register") {
      const { data, error } = await auth.signUp({
        email,
        password,
        options: { emailRedirectTo: redirectTo },
      });
      if (error) throw error;
      return !data.session;
    }
    const { error } = await (action === "google"
      ? auth.signInWithOAuth({ provider: "google", options: { redirectTo } })
      : action === "logout"
        ? auth.signOut({ scope: "local" })
        : auth.signInWithPassword({ email, password }));
    if (error) throw error;
    return false;
  }
}
