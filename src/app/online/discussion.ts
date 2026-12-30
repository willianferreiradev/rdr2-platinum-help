import type { Language } from "@services/language.service";

export interface Post {
  message: string;
  author?: string;
  createdAt?: string;
}
export interface Topic extends Post {
  game: string;
  platform: string;
  answers: Post[];
}

const guests = [
  "Django Não Tango",
  "Pistoleiro Papacu",
  "Billy Sem Bala",
  "Xerife do Pix",
  "Zé do Gatilho",
  "Kid Marmita",
  "Dona Dinamite",
  "Chico Chumbo",
  "Maria Espingarda",
  "Pé de Espora",
  "Tonho do Laço",
  "Tião Tremembé",
  "Pistoleiro de Crocs",
  "Bandido de Pantufa",
  "Vovó do Winchester",
  "Cowboy do Boleto",
];
const towns = [
  "Valentine",
  "Rhodes",
  "Strawberry",
  "Saint Denis",
  "Armadillo",
  "Blackwater",
  "Tumbleweed",
  "Van Horn",
  "Annesburg",
  "Lagras",
];
function pick(values: string[]) {
  return values[Math.floor(Math.random() * values.length)];
}
export function guestName() {
  const key = "rdr-guest-v1";
  const saved = localStorage.getItem(key);
  if (saved?.trim()) return saved;
  const alias = pick(guests) + " de " + pick(towns);
  localStorage.setItem(key, alias);
  return alias;
}

export function restorePost(value: unknown): Post | null {
  if (typeof value === "string") return { message: value };
  if (
    !value ||
    typeof value !== "object" ||
    !("message" in value) ||
    typeof value.message !== "string"
  )
    return null;
  const post: Post = { message: value.message };
  if ("author" in value && typeof value.author === "string")
    post.author = value.author;
  if (
    "createdAt" in value &&
    typeof value.createdAt === "string" &&
    Number.isFinite(Date.parse(value.createdAt))
  )
    post.createdAt = value.createdAt;
  return post;
}

export function displayTime(timestamp: string, lang: Language, now: number) {
  const locale = lang === "pt" ? "pt-BR" : lang;
  const date = new Date(timestamp);
  const minutes = Math.max(0, Math.floor((now - date.getTime()) / 60000));
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 525600],
    ["month", 43800],
    ["day", 1440],
    ["hour", 60],
  ];
  const [unit, size] = units.find(([, n]) => minutes >= n) ?? ["minute", 1];
  const relative = new Intl.RelativeTimeFormat(locale, {
    numeric: minutes ? "always" : "auto",
  }).format(-Math.floor(minutes / size), unit);
  const absolute = date.toLocaleString(locale, {
    dateStyle: "short",
    timeStyle: "short",
  });
  return relative + " · " + absolute;
}
