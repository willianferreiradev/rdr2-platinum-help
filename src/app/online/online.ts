import { Component, Input, OnDestroy } from "@angular/core";

import { TranslatePipe } from "@ngx-translate/core";

import { progressStore } from "@core/progress-store";
import type { Language } from "@services/language.service";
import {
  displayTime,
  guestName,
  type Post,
  restorePost,
  type Topic,
} from "./discussion";
import { trophies } from "./trophies";

const key = "rdr-online-v1";
@Component({
  selector: "guide-online",
  imports: [TranslatePipe],
  templateUrl: "./online.html",
  styleUrl: "./online.scss",
})
export class Online implements OnDestroy {
  alias = "";
  now = Date.now();
  readonly displayTime = displayTime;
  private timer?: number;

  ngOnInit() {
    this.timer = window.setInterval(() => (this.now = Date.now()), 60000);
  }

  ngOnDestroy() {
    window.clearInterval(this.timer);
  }

  @Input({ required: true }) lang!: Language;

  get trophies() {
    return trophies;
  }

  readonly platforms = ["PlayStation", "Xbox", "PC"];
  done = new Set<string>();
  topics: Topic[] = [];
  board = false;
  pending = false;
  game = "";
  platform = "";
  query = "";
  message = "";
  error = false;

  constructor() {
    try {
      this.alias = guestName();
      const saved = JSON.parse(progressStore.getItem(key) ?? "null");
      if (!saved) return;
      this.done = new Set(
        trophies.filter((t) => saved.done.includes(t.id)).map((t) => t.id),
      );
      for (const t of saved.topics) {
        const post = restorePost(t);
        if (
          !post ||
          !Array.isArray(t.answers) ||
          (t.platform && !this.platforms.includes(t.platform)) ||
          (t.game && !trophies.some((item) => item.id === t.game))
        )
          continue;
        this.topics.push({
          ...post,
          game: t.game,
          platform: t.platform,
          answers: t.answers.map(restorePost).filter(Boolean),
        });
      }
    } catch {
      this.error = true;
    }
  }

  name(id: string) {
    return this.trophies.find((t) => t.id === id)?.[this.lang];
  }

  get visible() {
    const q = this.query.trim().toLowerCase();
    return this.topics.filter(
      (t) =>
        (!this.game || this.game === t.game) &&
        (!this.platform || this.platform === t.platform) &&
        [
          this.name(t.game) ?? "",
          t.message,
          ...t.answers.map((a) => a.message),
        ].some((text) => text.toLowerCase().includes(q)),
    );
  }

  toggle(id: string) {
    if (this.done.has(id)) this.done.delete(id);
    else this.done.add(id);
    this.save();
  }

  boost(id: string) {
    this.game = id;
    this.query = "";
    this.board = true;
  }

  private makePost(text: string): Post {
    this.now = Date.now();
    return {
      message: text.trim(),
      author: this.alias,
      createdAt: new Date(this.now).toISOString(),
    };
  }

  post() {
    if (!this.message.trim()) return;
    this.topics.unshift({
      game: this.game,
      platform: this.platform,
      ...this.makePost(this.message),
      answers: [],
    });
    this.query = "";
    this.message = "";
    this.save();
  }

  reply(topic: Topic, text: string) {
    if (!text.trim()) return;
    topic.answers.push(this.makePost(text));
    this.save();
  }

  private save() {
    try {
      progressStore.setItem(
        key,
        JSON.stringify({ done: [...this.done], topics: this.topics }),
      );
      this.error = false;
    } catch {
      this.error = true;
    }
  }
}
