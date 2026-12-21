import { allCourses } from "@/data/courses";

/**
 * Powers the "Which courses can you apply for?" finder on the homepage.
 *
 * Matching reads the typical eligibility text already written in src/data/courses.ts,
 * so new courses appear in the finder automatically — no extra tags to maintain.
 * Results are indicative only; the page tells students a counsellor confirms what applies.
 */
export interface Stage {
  id: string;
  label: string;
  /** Receives the lower-cased eligibility text of a course. */
  test: (eligibility: string) => boolean;
}

/** "10+2", "10+2 · CLAT…", "Class 10 or 10+2", "10+2 or graduation" — open to any 12th-pass student. */
const openToAnyTwelfth = (e: string) => /^10\+2( ·| or graduation|$)/.test(e) || e.startsWith("class 10 or 10+2");

export const stages: Stage[] = [
  { id: "class10", label: "Class 10", test: (e) => e.startsWith("class") },
  {
    id: "pcb",
    label: "12th · Science (PCB)",
    test: (e) => openToAnyTwelfth(e) || /^10\+2 with .*(pcb|science)/.test(e),
  },
  {
    id: "pcm",
    label: "12th · Science (PCM)",
    test: (e) => openToAnyTwelfth(e) || /^10\+2 with .*(pcm|science|mathematics)/.test(e),
  },
  { id: "commerce-arts", label: "12th · Commerce or Arts", test: openToAnyTwelfth },
  { id: "graduate", label: "Graduate", test: (e) => e.includes("graduation") },
];

export const defaultStage = "pcb";
export const FINDER_LIMIT = 6;

export interface FinderResult {
  total: number;
  fields: number;
  picks: ReturnType<typeof allCourses>;
}

/** Every matching course, plus a short list that spreads across fields so students see their range of options. */
export function findCourses(stageId: string): FinderResult {
  const stage = stages.find((s) => s.id === stageId) ?? stages[1]!;
  const matches = allCourses().filter((c) => stage.test(c.eligibility.toLowerCase()));

  const byField = new Map<string, typeof matches>();
  for (const c of matches) byField.set(c.group, [...(byField.get(c.group) ?? []), c]);

  const picks: typeof matches = [];
  for (let round = 0; picks.length < FINDER_LIMIT; round++) {
    let added = false;
    for (const list of byField.values()) {
      const next = list[round];
      if (next && picks.length < FINDER_LIMIT) {
        picks.push(next);
        added = true;
      }
    }
    if (!added) break;
  }
  return { total: matches.length, fields: byField.size, picks };
}
