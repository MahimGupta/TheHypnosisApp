import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { type Session } from "./data";

type AppState = {
  favorites: string[];
  history: string[];
  downloaded: string[];
  subscribed: boolean;
  currentSession: Session | null;
  isPlaying: boolean;
  progress: number;
  toggleFavorite: (id: string) => void;
  toggleDownload: (id: string) => void;
  playSession: (session: Session) => void;
  togglePlay: () => void;
  setProgress: (p: number) => void;
  setSubscribed: (v: boolean) => void;
  closePlayer: () => void;
};

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() => {
    const s = localStorage.getItem("hypnosis-favs");
    return s ? JSON.parse(s) : [];
  });
  const [history, setHistory] = useState<string[]>(() => {
    const s = localStorage.getItem("hypnosis-history");
    return s ? JSON.parse(s) : [];
  });
  const [downloaded, setDownloaded] = useState<string[]>(() => {
    const s = localStorage.getItem("hypnosis-downloads");
    return s ? JSON.parse(s) : [];
  });
  const [subscribed, setSubscribed] = useState(() => localStorage.getItem("hypnosis-sub") === "true");
  const [currentSession, setCurrentSession] = useState<Session | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => localStorage.setItem("hypnosis-favs", JSON.stringify(favorites)), [favorites]);
  useEffect(() => localStorage.setItem("hypnosis-history", JSON.stringify(history)), [history]);
  useEffect(() => localStorage.setItem("hypnosis-downloads", JSON.stringify(downloaded)), [downloaded]);
  useEffect(() => localStorage.setItem("hypnosis-sub", String(subscribed)), [subscribed]);

  // Simulate progress when playing
  useEffect(() => {
    if (!isPlaying || !currentSession) return;
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= currentSession.duration) {
          setIsPlaying(false);
          return currentSession.duration;
        }
        return p + 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, currentSession]);

  const toggleFavorite = (id: string) => {
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  };

  const toggleDownload = (id: string) => {
    setDownloaded((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  };

  const playSession = (session: Session) => {
    setCurrentSession(session);
    setIsPlaying(true);
    setProgress(0);
    setHistory((h) => [session.id, ...h.filter((x) => x !== session.id)].slice(0, 20));
  };

  const togglePlay = () => setIsPlaying((p) => !p);
  const closePlayer = () => {
    setCurrentSession(null);
    setIsPlaying(false);
    setProgress(0);
  };

  return (
    <AppContext.Provider
      value={{
        favorites,
        history,
        downloaded,
        subscribed,
        currentSession,
        isPlaying,
        progress,
        toggleFavorite,
        toggleDownload,
        playSession,
        togglePlay,
        setProgress,
        setSubscribed,
        closePlayer,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
