import { elements, modules } from "@/data/ipt";

export type Comparison = { common: string[]; onlyFirst: string[]; onlySecond: string[] };

/** Splits two element sets into what they share and what is unique to each. */
export function compareGenomes(first: string[], second: string[]): Comparison {
  const a = new Set(first);
  const b = new Set(second);
  return {
    common: first.filter((id) => b.has(id)),
    onlyFirst: first.filter((id) => !b.has(id)),
    onlySecond: second.filter((id) => !a.has(id)),
  };
}

const familyOf = new Map(elements.map((e) => [e.id, e.family]));

/** Element count per family, largest first. */
export function familyCounts(ids: string[]): { family: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const id of ids) {
    const family = familyOf.get(id);
    if (family) counts.set(family, (counts.get(family) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([family, count]) => ({ family, count }))
    .sort((x, y) => y.count - x.count);
}

export const BUILD_STORAGE_KEY = "dnacomm-elemental-build";

export const starters = [
  { id: "template-education", labelFa: "محصول آموزشی", moduleIds: ["lms", "playlist", "notification"] },
  { id: "template-org-service", labelFa: "خدمت سازمانی", moduleIds: ["notification", "event-engine", "chat"] },
  { id: "template-loyalty", labelFa: "وفاداری مشتریان", moduleIds: ["loyalty", "gamification", "notification"] },
] as const;

/** Elements a starter template adds to the visitor's own combination. */
export function starterElementIds(starterId: string): string[] {
  const starter = starters.find((s) => s.id === starterId);
  if (!starter) return [];
  const ids = new Set<string>();
  for (const moduleId of starter.moduleIds) {
    for (const id of modules.find((m) => m.id === moduleId)?.elementIds ?? []) ids.add(id);
  }
  return [...ids];
}

export function buildBrief(ids: Iterable<string>, iptVersion: string) {
  return {
    type: "product-concept",
    ipt_version: iptVersion,
    element_ids: [...ids].sort(),
    status: "local-draft",
  };
}

export type CollabNote = { name?: string; phone?: string; contact?: string; message?: string };

/** The text copied from the optional collaboration note; nothing is ever sent. */
export function collabNoteText(path: string, note: CollabNote): string {
  return [
    `مسیر: ${path}`,
    note.name ? `نام: ${note.name}` : "",
    note.phone ? `تلفن: ${note.phone}` : "",
    note.contact ? `راه ارتباطی: ${note.contact}` : "",
    note.message ? `شرح: ${note.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export function shuffle<T>(items: T[], random: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const a = out[i] as T;
    out[i] = out[j] as T;
    out[j] = a;
  }
  return out;
}

/** The correct answer plus up to four other products, in random order. */
export function guessChoices<T extends { id: string }>(
  pool: T[],
  answerId: string,
  random: () => number = Math.random,
): T[] {
  const answer = pool.find((p) => p.id === answerId);
  const others = shuffle(
    pool.filter((p) => p.id !== answerId),
    random,
  ).slice(0, 4);
  return shuffle(answer ? [answer, ...others] : others, random);
}
