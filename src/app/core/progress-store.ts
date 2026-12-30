import { signal } from "@angular/core";

export const viewVersion = signal(0);
export const onlineKey = "rdr-online-v1";
export const progressStore = {
  owner: "",
  changed: () => {},
  key(key: string) {
    return this.owner ? this.owner + ":" + key : key;
  },
  getItem(key: string) {
    const value = localStorage.getItem(this.key(key));
    if (key !== onlineKey || !this.owner) return value;
    const topics =
      JSON.parse(localStorage.getItem(key) ?? "null")?.topics ?? [];
    return JSON.stringify({
      topics,
      done: JSON.parse(value ?? "null")?.done ?? [],
    });
  },
  setItem(key: string, value: string) {
    if (key === onlineKey && this.owner) {
      const { done, topics } = JSON.parse(value);
      const guest = JSON.parse(localStorage.getItem(key) ?? "null");
      localStorage.setItem(
        key,
        JSON.stringify({ done: guest?.done ?? [], topics }),
      );
      value = JSON.stringify({ done });
    }
    localStorage.setItem(this.key(key), value);
    this.changed();
  },
};
