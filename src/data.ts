export type Category = {
  id: string;
  name: string;
  description: string;
  hue: string;
};

export type Session = {
  id: string;
  title: string;
  category: string;
  duration: number; // seconds
  description: string;
  practitionerNote?: string;
  tags: string[];
  featured?: boolean;
  coverHue: string;
};

export const categories: Category[] = [
  { id: "stress", name: "Stress & Anxiety", description: "Gentle release and calm focus", hue: "#7dd3c0" },
  { id: "confidence", name: "Confidence & Self-Respect", description: "Strengthening inner fortitude", hue: "#a8c5b5" },
  { id: "sleep", name: "Sleep", description: "Deep rest and restoration", hue: "#8b9dc3" },
  { id: "habits", name: "Habit Change", description: "Rewiring patterns with ease", hue: "#c4a484" },
  { id: "strength", name: "Emotional Strength", description: "Resilience and boundaries", hue: "#e8d5c4" },
  { id: "reiki", name: "Hypnotic Reiki", description: "Blended healing experiences", hue: "#b8a9c9" },
];

export const sessions: Session[] = [
  {
    id: "fortress",
    title: "The Fortress of Self-Respect",
    category: "confidence",
    duration: 1480,
    description: "A guided journey to strengthen personal boundaries and reclaim your inner strength through a fortress metaphor.",
    practitionerNote: "This session uses visualization and gentle suggestion to reinforce self-worth.",
    tags: ["boundaries", "self-worth", "visualization"],
    featured: true,
    coverHue: "#a8c5b5",
  },
  {
    id: "release-tension",
    title: "Release the Tension",
    category: "stress",
    duration: 920,
    description: "A calming induction to let go of physical and mental tension, returning you to a state of ease.",
    tags: ["relaxation", "body", "breath"],
    featured: true,
    coverHue: "#7dd3c0",
  },
  {
    id: "deep-sleep",
    title: "Deep Sleep Restoration",
    category: "sleep",
    duration: 2100,
    description: "Gentle guidance into restorative sleep, with soft suggestions for peace through the night.",
    tags: ["sleep", "rest", "night"],
    coverHue: "#8b9dc3",
  },
  {
    id: "habit-shift",
    title: "Shifting a Habit",
    category: "habits",
    duration: 1120,
    description: "Support for changing a pattern with compassion and clear intention.",
    tags: ["habits", "change", "intention"],
    coverHue: "#c4a484",
  },
  {
    id: "emotional-anchor",
    title: "Emotional Anchor",
    category: "strength",
    duration: 860,
    description: "Create a personal anchor of calm strength you can return to whenever you need it.",
    tags: ["resilience", "anchor", "strength"],
    featured: true,
    coverHue: "#e8d5c4",
  },
  {
    id: "hypnotic-reiki-flow",
    title: "Hypnotic Reiki Flow",
    category: "reiki",
    duration: 1680,
    description: "A blended experience combining guided hypnosis with the gentle energy of Reiki.",
    practitionerNote: "Inspired by Beyza’s Hypnotic Reiki practice.",
    tags: ["reiki", "energy", "healing"],
    coverHue: "#b8a9c9",
  },
  {
    id: "morning-clarity",
    title: "Morning Clarity",
    category: "stress",
    duration: 640,
    description: "A short, uplifting session to begin the day with clear intention and calm energy.",
    tags: ["morning", "clarity", "focus"],
    coverHue: "#7dd3c0",
  },
  {
    id: "boundary-walk",
    title: "Walking Your Boundaries",
    category: "confidence",
    duration: 980,
    description: "Visualize and reinforce healthy boundaries with gentle, empowering guidance.",
    tags: ["boundaries", "self-respect"],
    coverHue: "#a8c5b5",
  },
];

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
