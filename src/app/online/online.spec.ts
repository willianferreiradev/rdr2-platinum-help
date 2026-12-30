import { beforeEach, expect, it } from "vitest";

import { Online } from "./online";

beforeEach(() => localStorage.clear());
it("restores trophies independently of language", () => {
  const o = new Online();
  expect(new Set(o.trophies.map((t) => t.id)).size).toBe(17);
  o.toggle("mvp");
  expect(new Online().done.has("mvp")).toBe(true);
});
it("filters local boost threads and preserves replies", () => {
  const o = new Online();
  o.boost("rival");
  o.platform = "PlayStation";
  o.message = "  ";
  o.post();
  expect(o.topics).toHaveLength(0);
  o.message = "Hoje";
  o.post();
  o.reply(o.topics[0], "20h");
  o.platform = "PC";
  expect(o.visible).toHaveLength(0);
  const restored = new Online();
  restored.query = "20h";
  expect(restored.visible[0].game).toBe("rival");
});
it("keeps a local alias and independent timestamps across visits", () => {
  const first = new Online();
  first.message = "Boost";
  first.post();
  const second = new Online();
  second.reply(second.topics[0], "Sim");
  const topic = new Online().topics[0];
  expect(first.alias).toBeTruthy();
  expect(topic.author).toBe(first.alias);
  expect(topic.answers[0].author).toBe(first.alias);
  expect(topic.answers[0].createdAt).toBeTruthy();
  const stamp = topic.createdAt!;
  expect(
    first.displayTime(stamp, "pt", Date.parse(stamp) + 365 * 86400000),
  ).toContain("há 1 ano");
});
it("keeps legacy messages without inventing dates or authors", () => {
  localStorage.setItem(
    "rdr-online-v1",
    JSON.stringify({
      done: [],
      topics: [{ message: "Old", answers: ["Reply"], game: "", platform: "" }],
    }),
  );
  const topic = new Online().topics[0];
  expect(topic.createdAt).toBeUndefined();
  expect(topic.answers).toEqual([{ message: "Reply" }]);
});
