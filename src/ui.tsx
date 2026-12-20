import { NavLink } from "react-router-dom";
import { Download, Heart, Home, Library, Pause, Play, UserRound, X } from "lucide-react";
import { categoryById, formatClock, formatDuration, type Session } from "./data";
import { useApp } from "./context";

export function Mark({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="grid h-9 w-9 place-items-center rounded-full border border-line text-[13px] tracking-[0.18em] text-parchment">
        F
      </span>
      <span className="leading-tight">
        <span className="block text-[15px] font-medium tracking-wide">Fortitude</span>
        <span className="block text-[11px] uppercase tracking-[0.22em] text-mist">Healing</span>
      </span>
    </div>
  );
}

export function Cover({
  session,
  className = "",
}: {
  session: Session;
  className?: string;
}) {
  return (
    <img
      src={session.cover}
      alt=""
      className={`object-cover ${className}`}
    />
  );
}

export function Poster({
  session,
  className = "",
}: {
  session: Session;
  className?: string;
}) {
  const { locked } = useApp();
  const cat = categoryById(session.category);
  return (
    <NavLink to={`/session/${session.id}`} className={`group relative block overflow-hidden bg-panel ${className}`}>
      <Cover
        session={session}
        className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-[1.04]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/10" />
      <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-4 lg:p-5">
        <span className="text-[11px] uppercase tracking-[0.18em] text-parchment/75">{cat?.name}</span>
        <span className="display text-2xl leading-none text-parchment lg:text-3xl">{session.title}</span>
        <span className="text-sm text-parchment/75">
          {formatDuration(session.duration)}
          {session.free ? " · Open" : locked(session) ? " · Membership" : ""}
        </span>
      </span>
    </NavLink>
  );
}

export function SessionRow({ session }: { session: Session }) {
  const { favorites, toggleFavorite, locked } = useApp();
  const cat = categoryById(session.category);
  const saved = favorites.includes(session.id);
  return (
    <article className="group grid grid-cols-[92px_1fr_auto] items-center gap-4 border-b border-line py-4">
      <NavLink to={`/session/${session.id}`} className="block overflow-hidden rounded-md">
        <Cover session={session} className="h-[92px] w-[92px] transition duration-300 group-hover:scale-[1.03]" />
      </NavLink>
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-[0.18em] text-mist">{cat?.name}</p>
        <NavLink to={`/session/${session.id}`} className="display mt-1 block text-[22px] leading-none text-parchment">
          {session.title}
        </NavLink>
        <p className="mt-2 text-sm text-mist">
          {formatDuration(session.duration)}
          {session.free ? " · Introduction" : locked(session) ? " · Membership" : ""}
        </p>
      </div>
      <button
        type="button"
        aria-label={saved ? "Remove from saved" : "Save session"}
        onClick={() => toggleFavorite(session.id)}
        className="grid h-11 w-11 place-items-center rounded-full border border-line text-parchment"
      >
        <Heart size={16} fill={saved ? "currentColor" : "none"} />
      </button>
    </article>
  );
}

const links = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/library", label: "Library", icon: Library, end: false },
  { to: "/saved", label: "Saved", icon: Heart, end: false },
  { to: "/profile", label: "Profile", icon: UserRound, end: false },
];

export function Shell({ children }: { children: React.ReactNode }) {
  const app = useApp();
  return (
    <div className="min-h-full lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen flex-col border-r border-line px-6 py-8 lg:flex">
        <Mark />
        <nav className="mt-12 flex flex-col gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-full px-3 py-2.5 text-sm ${
                  isActive ? "bg-panel text-parchment" : "text-mist hover:text-parchment"
                }`
              }
            >
              <l.icon size={16} />
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto text-xs leading-relaxed text-mist">
          {app.plan ? "Membership active" : "Two sessions open"}
          <NavLink to="/subscribe" className="mt-2 block text-gold">
            {app.plan ? "Manage plan" : "See membership"}
          </NavLink>
        </div>
      </aside>
      <div className="min-w-0 pb-28 lg:pb-24">
        <header className="flex items-center justify-between border-b border-line px-5 py-4 lg:hidden">
          <Mark />
          <NavLink to="/subscribe" className="text-sm text-gold">
            {app.plan ? "Member" : "Join"}
          </NavLink>
        </header>
        {children}
      </div>
      <MiniPlayer />
      <FullPlayer />
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ink/95 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-lg justify-around px-2 py-2">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `flex min-h-11 min-w-16 flex-col items-center justify-center gap-1 text-[11px] ${
                  isActive ? "text-parchment" : "text-mist"
                }`
              }
            >
              <l.icon size={18} />
              {l.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}

function MiniPlayer() {
  const { current, playing, progress, togglePlay, setExpanded, closePlayer } = useApp();
  if (!current) return null;
  const pct = (progress / current.duration) * 100;
  return (
    <div className="fixed inset-x-0 bottom-16 z-40 px-3 lg:bottom-4 lg:left-60 lg:right-4">
      <div className="flex w-full items-center gap-3 rounded-2xl border border-line bg-ink-2 p-2 text-left shadow-2xl">
        <button type="button" onClick={() => setExpanded(true)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
          <Cover session={current} className="h-12 w-12 rounded-lg" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm">{current.title}</span>
            <span className="mt-1 block h-0.5 overflow-hidden rounded-full bg-line">
              <span className="block h-full bg-gold" style={{ width: `${pct}%` }} />
            </span>
          </span>
        </button>
        <button
          type="button"
          aria-label={playing ? "Pause" : "Play"}
          onClick={togglePlay}
          className="grid h-11 w-11 place-items-center rounded-full bg-parchment text-ink"
        >
          {playing ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
        </button>
        <button type="button" aria-label="Close player" onClick={closePlayer} className="grid h-11 w-11 place-items-center text-mist">
          <X size={16} />
        </button>
      </div>
    </div>
  );
}

function FullPlayer() {
  const app = useApp();
  const { current, expanded } = app;
  if (!current || !expanded) return null;
  const pct = (app.progress / current.duration) * 100;
  const saved = app.favorites.includes(current.id);
  const offline = app.downloaded.includes(current.id);
  const timers = [null, 15, 30, 45] as const;
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-ink">
      <div className="relative grid min-h-full lg:grid-cols-2">
        <div className="relative min-h-[46vh] lg:min-h-screen">
          <img src={current.cover} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute inset-0 bg-ink/35" />
          <button type="button" onClick={() => app.setExpanded(false)} className="absolute left-5 top-5 text-sm text-parchment">
            Close
          </button>
          <div className="absolute inset-0 grid place-items-center">
            <div className="relative grid h-64 w-64 place-items-center">
              <span className={`absolute inset-0 rounded-full border border-parchment/40 ${app.playing ? "breathe" : ""}`} />
              <span className="absolute inset-8 rounded-full border border-parchment/25" />
              <img src={current.cover} alt="" className="h-36 w-36 rounded-full object-cover" />
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center px-6 py-10 lg:px-14">
          <p className="text-[11px] uppercase tracking-[0.22em] text-mist">Now playing</p>
          <h1 className="display mt-3 text-5xl leading-none lg:text-6xl">{current.title}</h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-mist">{current.description}</p>
          <input
            aria-label="Session progress"
            type="range"
            min={0}
            max={current.duration}
            value={app.progress}
            onChange={(e) => app.seek(Number(e.target.value))}
            className="mt-8 w-full accent-gold"
          />
          <div className="mt-2 flex justify-between text-xs text-mist">
            <span>{formatClock(app.progress)}</span>
            <span>{formatClock(current.duration)}</span>
          </div>
          <div className="mt-2 h-0.5 overflow-hidden bg-line">
            <div className="h-full bg-gold" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-8 flex items-center gap-4">
            <button
              type="button"
              aria-label={saved ? "Remove from saved" : "Save"}
              onClick={() => app.toggleFavorite(current.id)}
              className="grid h-12 w-12 place-items-center rounded-full border border-line"
            >
              <Heart size={18} fill={saved ? "currentColor" : "none"} />
            </button>
            <button
              type="button"
              onClick={app.togglePlay}
              className="grid h-16 w-16 place-items-center rounded-full bg-parchment text-ink"
            >
              {app.playing ? <Pause size={22} /> : <Play size={22} className="ml-0.5" />}
            </button>
            <button
              type="button"
              aria-label={offline ? "Remove download" : "Save for offline"}
              onClick={() => app.toggleDownload(current.id)}
              className={`grid h-12 w-12 place-items-center rounded-full border ${offline ? "border-gold text-gold" : "border-line"}`}
            >
              <Download size={18} />
            </button>
          </div>
          <div className="mt-10">
            <p className="text-[11px] uppercase tracking-[0.18em] text-mist">Sleep timer</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {timers.map((m) => (
                <button
                  key={String(m)}
                  type="button"
                  onClick={() => app.setSleep(m)}
                  className={`min-h-11 rounded-full px-4 text-sm ${
                    app.sleepMin === m ? "bg-parchment text-ink" : "border border-line text-mist"
                  }`}
                >
                  {m == null ? "Off" : `${m}m`}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
