import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { sessions as catalog, type CategoryId, type Session } from "./data";

export type Plan = "monthly" | "annual" | null;

type Extra = Session & { custom?: boolean; published?: boolean };

type State = {
  ready: boolean;
  onboarded: boolean;
  intention: CategoryId | null;
  name: string;
  favorites: string[];
  history: string[];
  downloaded: string[];
  plan: Plan;
  reminders: boolean;
  custom: Extra[];
  unpublished: string[];
  current: Session | null;
  playing: boolean;
  progress: number;
  expanded: boolean;
  sleepMin: number | null;
  complete: (opts: { intention: CategoryId | null; name: string }) => void;
  setIntention: (id: CategoryId | null) => void;
  toggleFavorite: (id: string) => void;
  toggleDownload: (id: string) => void;
  setPlan: (plan: Plan) => void;
  setReminders: (v: boolean) => void;
  play: (session: Session) => void;
  togglePlay: () => void;
  seek: (seconds: number) => void;
  setExpanded: (v: boolean) => void;
  closePlayer: () => void;
  setSleep: (min: number | null) => void;
  togglePublished: (id: string) => void;
  addSession: (draft: { title: string; category: CategoryId; description: string; duration: number }) => void;
  library: Session[];
  locked: (session: Session) => boolean;
};

const Ctx = createContext<State | null>(null);
const KEY = "fortitude-v1";

type Saved = {
  onboarded: boolean;
  intention: CategoryId | null;
  name: string;
  favorites: string[];
  history: string[];
  downloaded: string[];
  plan: Plan;
  reminders: boolean;
  custom: Extra[];
  unpublished: string[];
};

function load(): Partial<Saved> {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Partial<Saved>) : {};
  } catch {
    return {};
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const saved = useMemo(load, []);
  const [onboarded, setOnboarded] = useState(saved.onboarded ?? false);
  const [intention, setIntentionState] = useState<CategoryId | null>(saved.intention ?? null);
  const [name, setName] = useState(saved.name ?? "");
  const [favorites, setFavorites] = useState<string[]>(saved.favorites ?? []);
  const [history, setHistory] = useState<string[]>(saved.history ?? []);
  const [downloaded, setDownloaded] = useState<string[]>(saved.downloaded ?? []);
  const [plan, setPlanState] = useState<Plan>(saved.plan ?? null);
  const [reminders, setRemindersState] = useState(saved.reminders ?? true);
  const [custom, setCustom] = useState<Extra[]>(saved.custom ?? []);
  const [unpublished, setUnpublished] = useState<string[]>(saved.unpublished ?? []);
  const [current, setCurrent] = useState<Session | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [sleepMin, setSleepMin] = useState<number | null>(null);
  const [slept, setSlept] = useState(0);

  useEffect(() => {
    const payload: Saved = {
      onboarded,
      intention,
      name,
      favorites,
      history,
      downloaded,
      plan,
      reminders,
      custom,
      unpublished,
    };
    localStorage.setItem(KEY, JSON.stringify(payload));
  }, [onboarded, intention, name, favorites, history, downloaded, plan, reminders, custom, unpublished]);

  useEffect(() => {
    if (!playing || !current) return;
    const id = window.setInterval(() => {
      setProgress((p) => {
        if (p + 1 >= current.duration) {
          setPlaying(false);
          return current.duration;
        }
        return p + 1;
      });
      setSlept((n) => n + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [playing, current]);

  useEffect(() => {
    if (!playing || sleepMin == null) return;
    if (slept >= sleepMin * 60) {
      setPlaying(false);
      setSleepMin(null);
      setSlept(0);
    }
  }, [playing, sleepMin, slept]);

  const library = useMemo(() => {
    const base = [...catalog, ...custom.filter((s) => !catalog.some((c) => c.id === s.id))];
    return base.filter((s) => !unpublished.includes(s.id));
  }, [custom, unpublished]);

  const locked = (session: Session) => !session.free && plan == null;

  const value: State = {
    ready: true,
    onboarded,
    intention,
    name,
    favorites,
    history,
    downloaded,
    plan,
    reminders,
    custom,
    unpublished,
    current,
    playing,
    progress,
    expanded,
    sleepMin,
    complete: ({ intention: next, name: n }) => {
      setIntentionState(next);
      setName(n.trim());
      setOnboarded(true);
    },
    setIntention: setIntentionState,
    toggleFavorite: (id) =>
      setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])),
    toggleDownload: (id) =>
      setDownloaded((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id])),
    setPlan: setPlanState,
    setReminders: setRemindersState,
    play: (session) => {
      if (locked(session)) return;
      setCurrent(session);
      setProgress(0);
      setSlept(0);
      setPlaying(true);
      setExpanded(true);
      setHistory((h) => [session.id, ...h.filter((x) => x !== session.id)].slice(0, 24));
    },
    togglePlay: () => setPlaying((p) => !p),
    seek: (seconds) => {
      if (!current) return;
      setProgress(Math.max(0, Math.min(current.duration, seconds)));
    },
    setExpanded,
    closePlayer: () => {
      setCurrent(null);
      setPlaying(false);
      setProgress(0);
      setExpanded(false);
      setSleepMin(null);
      setSlept(0);
    },
    setSleep: (min) => {
      setSleepMin(min);
      setSlept(0);
    },
    togglePublished: (id) =>
      setUnpublished((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])),
    addSession: (draft) => {
      const id = `custom-${Date.now()}`;
      const session: Extra = {
        id,
        title: draft.title.trim() || "Untitled session",
        category: draft.category,
        duration: draft.duration,
        description: draft.description.trim() || "A new recording, ready for the library.",
        method: "Added from the studio.",
        note: "Visible to subscribers as soon as it is published.",
        tags: ["new"],
        cover: "/covers/linen.jpg",
        listens: 0,
        custom: true,
      };
      setCustom((list) => [session, ...list]);
    },
    library,
    locked,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp outside provider");
  return ctx;
}
