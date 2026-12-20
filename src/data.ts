export type CategoryId =
  | "stress"
  | "confidence"
  | "sleep"
  | "habits"
  | "strength"
  | "reiki";

export type Category = {
  id: CategoryId;
  name: string;
  line: string;
};

export type Session = {
  id: string;
  title: string;
  category: CategoryId;
  duration: number;
  description: string;
  method: string;
  note: string;
  tags: string[];
  cover: string;
  free?: boolean;
  featured?: boolean;
  series?: string;
  seriesStep?: number;
  listens: number;
};

export const categories: Category[] = [
  { id: "stress", name: "Stress & Anxiety", line: "Settle the body before the mind argues." },
  { id: "confidence", name: "Confidence & Self-Respect", line: "Boundaries held without hardening." },
  { id: "sleep", name: "Sleep", line: "A quiet way down, and a way back if you wake." },
  { id: "habits", name: "Habit Change", line: "A pause between the cue and the old reply." },
  { id: "strength", name: "Emotional Strength", line: "Steadiness you can return to." },
  { id: "reiki", name: "Hypnotic Reiki", line: "Guided attention with a gentler current." },
];

export const sessions: Session[] = [
  {
    id: "release-tension",
    title: "Release the Tension",
    category: "stress",
    duration: 920,
    description: "A short induction for the jaw, the shoulders, and the thought that will not sit down.",
    method: "Breath, progressive release, and a simple suggestion to let the body lead.",
    note: "A good first session. Nothing is asked of you except to listen.",
    tags: ["breath", "body", "evening"],
    cover: "/covers/water.jpg",
    free: true,
    featured: true,
    series: "foundations",
    seriesStep: 1,
    listens: 1284,
  },
  {
    id: "fortress",
    title: "The Fortress of Self-Respect",
    category: "confidence",
    duration: 1480,
    description: "A guided walk around the walls you are willing to keep, and the gates you choose to open.",
    method: "A fortress metaphor for boundaries, self-worth, and the right to take up space.",
    note: "Written for people who are kind to everyone except themselves.",
    tags: ["boundaries", "self-worth"],
    cover: "/covers/fortress.jpg",
    featured: true,
    series: "foundations",
    seriesStep: 2,
    listens: 966,
  },
  {
    id: "emotional-anchor",
    title: "Emotional Anchor",
    category: "strength",
    duration: 860,
    description: "A personal place of calm you can find again when the day asks too much.",
    method: "Anchoring: a felt sense, a word, and a future moment you rehearse while calm.",
    note: "Use it once in quiet, then return to the same cue when you need it.",
    tags: ["resilience", "anchor"],
    cover: "/covers/stone.jpg",
    series: "foundations",
    seriesStep: 3,
    listens: 742,
  },
  {
    id: "deep-sleep",
    title: "Deep Sleep Restoration",
    category: "sleep",
    duration: 2100,
    description: "A long descent. The voice stays with you until the room is enough.",
    method: "Slow induction, body scan, and sleep suggestions that fade rather than end sharply.",
    note: "Best with the sleep timer set to the end of the session.",
    tags: ["night", "rest"],
    cover: "/covers/night.jpg",
    series: "foundations",
    seriesStep: 4,
    listens: 1540,
  },
  {
    id: "morning-clarity",
    title: "Morning Clarity",
    category: "stress",
    duration: 640,
    description: "Ten minutes before the day begins, so you choose the first hour instead of inheriting it.",
    method: "Light induction and a clear intention, kept short on purpose.",
    note: "Included with the introduction. No subscription required.",
    tags: ["morning", "focus"],
    cover: "/covers/linen.jpg",
    free: true,
    listens: 880,
  },
  {
    id: "boundary-walk",
    title: "Walking Your Boundaries",
    category: "confidence",
    duration: 980,
    description: "Practice saying what is welcome and what is not, while the body stays soft.",
    method: "Visualization of a gate, then language you can actually use later.",
    note: "Pairs well with The Fortress of Self-Respect.",
    tags: ["boundaries", "voice"],
    cover: "/covers/gate.jpg",
    listens: 511,
  },
  {
    id: "settling",
    title: "Settling the Mind",
    category: "stress",
    duration: 780,
    description: "For the evening when thoughts keep arriving after you have already decided to stop.",
    method: "A narrowing of attention, from the room to the breath to a single quiet image.",
    note: "You do not have to empty the mind. You only have to stop chasing it.",
    tags: ["evening", "thoughts"],
    cover: "/covers/smoke.jpg",
    listens: 690,
  },
  {
    id: "evening-cup",
    title: "The Evening Cup",
    category: "sleep",
    duration: 540,
    description: "A brief wind-down. Useful when you want sleep, not a long journey.",
    method: "Sensory settling and a short countdown into rest.",
    note: "Nine minutes. Headphones recommended, not required.",
    tags: ["short", "night"],
    cover: "/covers/cup.jpg",
    listens: 430,
  },
  {
    id: "habit-shift",
    title: "Shifting a Habit",
    category: "habits",
    duration: 1120,
    description: "A compassionate interruption of a pattern you are tired of repeating.",
    method: "Cue, pause, and a new response rehearsed while relaxed.",
    note: "Choose one habit before you begin. The session asks you to name it.",
    tags: ["habits", "choice"],
    cover: "/covers/path.jpg",
    listens: 608,
  },
  {
    id: "craving-pause",
    title: "The Pause Before the Craving",
    category: "habits",
    duration: 720,
    description: "A short practice for the moment just before the automatic reach.",
    method: "Urge surfing: notice, name, and let the wave pass without a lecture.",
    note: "Designed to be replayed. Familiarity is part of the method.",
    tags: ["craving", "short"],
    cover: "/covers/path.jpg",
    listens: 355,
  },
  {
    id: "hypnotic-reiki-flow",
    title: "Hypnotic Reiki Flow",
    category: "reiki",
    duration: 1680,
    description: "Guided hypnosis held alongside the quieter attention of Reiki.",
    method: "Beyza’s blended practice: induction, then a still, receptive listening.",
    note: "Nothing is required of you. Rest is the participation.",
    tags: ["reiki", "healing"],
    cover: "/covers/glow.jpg",
    featured: true,
    listens: 812,
  },
  {
    id: "steady-room",
    title: "The Steady Room",
    category: "strength",
    duration: 1040,
    description: "A place inside the day that does not move when everything else does.",
    method: "Spatial visualization and a return cue you can use in public.",
    note: "Useful before a difficult conversation.",
    tags: ["steadiness", "work"],
    cover: "/covers/room.jpg",
    listens: 274,
  },
];

export const series = {
  id: "foundations",
  title: "Foundations",
  line: "Four sessions. The order is a suggestion, not a rule.",
};

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (s === 0) return `${m} min`;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function formatClock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}

export function categoryById(id: string) {
  return categories.find((c) => c.id === id);
}
