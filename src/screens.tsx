import { useMemo, useState, type ReactNode } from "react";
import { NavLink, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Download, Play, Search } from "lucide-react";
import {
  categories,
  categoryById,
  formatDuration,
  series,
  sessions as catalog,
  type CategoryId,
  type Session,
} from "./data";
import { useApp } from "./context";
import { Cover, Poster } from "./ui";

function useAll(): Session[] {
  const { custom } = useApp();
  return [...catalog, ...custom];
}

function findSession(all: Session[], id: string | undefined) {
  return all.find((s) => s.id === id);
}

export function Welcome() {
  const { complete } = useApp();
  const [name, setName] = useState("");
  const [intention, setIntention] = useState<CategoryId | null>(null);
  return (
    <div className="grid min-h-full lg:grid-cols-2">
      <div className="relative hidden min-h-screen lg:block">
        <img src="/covers/room.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/35" />
        <div className="absolute bottom-0 left-0 right-0 p-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-parchment/80">Fortitude Healing</p>
          <p className="display mt-3 max-w-md text-5xl leading-none text-parchment">The room is already quiet.</p>
        </div>
      </div>
      <div className="flex flex-col px-6 py-8 lg:px-12 lg:py-12">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold">Begin</p>
        <h1 className="display mt-3 text-5xl leading-[0.95] lg:text-6xl">What did you come to set down?</h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-mist">
          Original sessions by Beyza Haddock. Pick a focus. The library arranges itself around it.
        </p>
        <label className="mt-8 block max-w-md text-sm text-mist">
          What should we call you
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Optional"
            className="mt-2 w-full border-b border-line bg-transparent py-3 text-lg text-parchment outline-none placeholder:text-mist/50"
          />
        </label>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {categories.map((c) => {
            const cover = catalog.find((s) => s.category === c.id)?.cover;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setIntention(c.id)}
                className={`relative h-36 overflow-hidden text-left ${intention === c.id ? "ring-2 ring-gold" : ""}`}
              >
                {cover && <img src={cover} alt="" className="absolute inset-0 h-full w-full object-cover" />}
                <span className="absolute inset-0 bg-ink/55" />
                <span className="absolute inset-x-0 bottom-0 p-4">
                  <span className="display block text-2xl leading-none">{c.name}</span>
                  <span className="mt-1 block text-xs text-parchment/80">{c.line}</span>
                </span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => complete({ intention, name })}
          className="mt-8 min-h-12 max-w-xs rounded-full bg-parchment text-ink"
        >
          Enter the library
        </button>
      </div>
    </div>
  );
}

export function Home() {
  const app = useApp();
  const today = app.library.find((s) => s.id === "fortress") ?? app.library[0];
  const continueId = app.history[0];
  const continueSession = app.library.find((s) => s.id === continueId);
  const recommended = useMemo(() => {
    const rest = app.library.filter((s) => s.id !== today?.id);
    if (!app.intention) return rest.slice(0, 4);
    return [...rest.filter((s) => s.category === app.intention), ...rest.filter((s) => s.category !== app.intention)].slice(0, 4);
  }, [app.library, app.intention, today]);
  const program = catalog.filter((s) => s.series === "foundations").sort((a, b) => (a.seriesStep ?? 0) - (b.seriesStep ?? 0));
  const hour = new Date().getHours();
  const hello = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const morning = app.library.find((s) => s.id === "morning-clarity");
  const midday = app.library.find((s) => s.id === "emotional-anchor");
  const night = app.library.find((s) => s.id === "deep-sleep");
  const openNow = app.library.filter((s) => s.free);

  return (
    <div>
      <section className="grid lg:min-h-[calc(100vh-0px)] lg:grid-cols-[1.35fr_0.75fr]">
        {today && (
          <NavLink to={`/session/${today.id}`} className="group relative min-h-[78vh] lg:min-h-screen">
            <Cover session={today} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-[1.03]" />
            <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/20" />
            <span className="absolute inset-x-0 bottom-0 flex flex-col p-6 lg:p-10">
              <span className="text-[11px] uppercase tracking-[0.22em] text-gold">
                {hello}
                {app.name ? `, ${app.name}` : ""} · Today
              </span>
              <span className="display mt-3 max-w-xl text-5xl leading-[0.95] lg:text-7xl">{today.title}</span>
              <span className="mt-4 max-w-md text-base leading-relaxed text-parchment/80">{today.description}</span>
              <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-parchment px-5 py-3 text-sm text-ink">
                <Play size={14} /> {formatDuration(today.duration)} · Begin
              </span>
            </span>
          </NavLink>
        )}
        <div className="grid border-line sm:grid-cols-2 lg:grid-cols-1 lg:border-l">
          <div className="border-b border-line p-6">
            <p className="text-[11px] uppercase tracking-[0.18em] text-mist">Continue</p>
            {continueSession ? (
              <NavLink to={`/session/${continueSession.id}`} className="mt-4 flex gap-4">
                <Cover session={continueSession} className="h-24 w-20 object-cover" />
                <span>
                  <span className="display block text-3xl leading-none">{continueSession.title}</span>
                  <span className="mt-2 block text-sm text-mist">{formatDuration(continueSession.duration)} · Pick up where you left off</span>
                </span>
              </NavLink>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-mist">Your first session will wait here the moment you press play.</p>
            )}
          </div>
          <div className="border-b border-line p-6">
            <p className="text-[11px] uppercase tracking-[0.18em] text-mist">Open without membership</p>
            <ul className="mt-4 space-y-3">
              {openNow.map((s) => (
                <li key={s.id}>
                  <NavLink to={`/session/${s.id}`} className="flex items-center justify-between gap-3">
                    <span className="display text-2xl leading-none">{s.title}</span>
                    <span className="shrink-0 text-xs text-gold">{formatDuration(s.duration)}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <NavLink to="/subscribe" className="relative min-h-40 overflow-hidden p-6 sm:col-span-2 lg:col-span-1">
            <img src="/covers/glow.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
            <span className="absolute inset-0 bg-ink/55" />
            <span className="relative">
              <span className="text-[11px] uppercase tracking-[0.18em] text-parchment/70">Membership</span>
              <span className="display mt-2 block text-3xl leading-none">
                {app.plan ? "The library is yours." : "Twelve sessions. Two are already open."}
              </span>
              <span className="mt-3 block text-sm text-gold">{app.plan ? "Manage plan" : "See annual and monthly"}</span>
            </span>
          </NavLink>
        </div>
      </section>

      <section className="px-5 py-10 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="display text-4xl lg:text-5xl">For this focus</h2>
            <p className="mt-2 text-sm text-mist">
              {app.intention
                ? `Arranged around ${categoryById(app.intention)?.name.toLowerCase()}.`
                : "A wider cut of the library, before you choose a focus."}
            </p>
          </div>
          <NavLink to="/library" className="shrink-0 text-sm text-gold">
            Full library
          </NavLink>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {recommended.map((s) => (
            <Poster key={s.id} session={s} className="aspect-[3/4]" />
          ))}
        </div>
      </section>

      <section className="border-y border-line px-5 py-10 lg:px-8">
        <h2 className="display text-4xl">The day, in three sittings</h2>
        <div className="mt-6 grid gap-3 lg:grid-cols-3">
          {morning && <Sitting label="Morning" session={morning} />}
          {midday && <Sitting label="Afternoon" session={midday} />}
          {night && <Sitting label="Night" session={night} />}
        </div>
      </section>

      <section className="py-10">
        <div className="flex items-end justify-between px-5 lg:px-8">
          <div>
            <h2 className="display text-4xl lg:text-5xl">{series.title}</h2>
            <p className="mt-2 max-w-md text-sm text-mist">{series.line}</p>
          </div>
        </div>
        <div className="mt-6 flex gap-3 overflow-x-auto px-5 pb-2 scrollbar-none lg:px-8">
          {program.map((s, i) => (
            <div key={s.id} className="w-[78vw] shrink-0 sm:w-80">
              <p className="mb-2 text-xs tracking-[0.18em] text-gold">0{i + 1}</p>
              <Poster session={s} className="h-[460px]" />
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="px-5 pb-4 lg:px-8">
          <h2 className="display text-4xl">Where to begin</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map((c) => {
            const sample = app.library.find((s) => s.category === c.id);
            const count = app.library.filter((s) => s.category === c.id).length;
            return (
              <NavLink key={c.id} to={`/library?cat=${c.id}`} className="group relative h-56 overflow-hidden border-t border-line sm:h-64">
                {sample && <Cover session={sample} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-105" />}
                <span className="absolute inset-0 bg-ink/50" />
                <span className="absolute inset-0 flex flex-col justify-end p-6">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-parchment/70">{count} sessions</span>
                  <span className="display mt-1 text-4xl leading-none">{c.name}</span>
                  <span className="mt-2 max-w-xs text-sm text-parchment/80">{c.line}</span>
                </span>
              </NavLink>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function Sitting({ label, session }: { label: string; session: Session }) {
  return (
    <NavLink to={`/session/${session.id}`} className="group relative min-h-64 overflow-hidden">
      <Cover session={session} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-105" />
      <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 p-5">
        <span className="text-[11px] uppercase tracking-[0.18em] text-gold">{label}</span>
        <span className="display mt-2 block text-3xl leading-none">{session.title}</span>
        <span className="mt-2 block text-sm text-parchment/75">{formatDuration(session.duration)}</span>
      </span>
    </NavLink>
  );
}

export function Library() {
  const { library } = useApp();
  const [params, setParams] = useSearchParams();
  const cat = params.get("cat");
  const q = params.get("q") ?? "";
  const filtered = library.filter((s) => {
    const byCat = !cat || s.category === cat;
    const hay = `${s.title} ${s.description} ${s.tags.join(" ")}`.toLowerCase();
    return byCat && hay.includes(q.trim().toLowerCase());
  });

  return (
    <div className="px-5 py-8 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="display text-5xl lg:text-6xl">The library</h1>
          <p className="mt-3 max-w-lg text-sm text-mist">
            {filtered.length} sessions. Search by the feeling, then open the room that fits.
          </p>
        </div>
        <label className="flex min-w-64 flex-1 items-center gap-3 border-b border-line py-3 lg:max-w-sm">
          <Search size={16} className="text-mist" />
          <input
            value={q}
            onChange={(e) => {
              const next = new URLSearchParams(params);
              if (e.target.value) next.set("q", e.target.value);
              else next.delete("q");
              setParams(next, { replace: true });
            }}
            placeholder="Search sessions"
            className="w-full bg-transparent outline-none placeholder:text-mist/60"
          />
        </label>
      </div>
      <div className="mt-6 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        <FilterChip active={!cat} onClick={() => setParams(q ? { q } : {})}>
          All
        </FilterChip>
        {categories.map((c) => (
          <FilterChip
            key={c.id}
            active={cat === c.id}
            onClick={() => setParams(q ? { cat: c.id, q } : { cat: c.id })}
          >
            {c.name}
          </FilterChip>
        ))}
      </div>
      <div className="mt-6">
        {filtered.length === 0 ? (
          <p className="py-16 text-sm text-mist">Nothing matches that yet. Try another word, or clear the filter.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((s, i) => (
              <Poster
                key={s.id}
                session={s}
                className={i === 0 ? "col-span-2 aspect-[16/10] lg:row-span-2 lg:aspect-auto lg:min-h-[520px]" : "aspect-[3/4]"}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-11 shrink-0 rounded-full px-4 text-sm ${active ? "bg-parchment text-ink" : "border border-line text-mist"}`}
    >
      {children}
    </button>
  );
}

export function SessionPage() {
  const { id } = useParams();
  const all = useAll();
  const session = findSession(all, id);
  const app = useApp();
  const navigate = useNavigate();
  if (!session) {
    return (
      <div>
        <h1 className="display text-4xl">This session is not in the library.</h1>
        <NavLink to="/library" className="mt-4 inline-block text-gold">
          Return to the library
        </NavLink>
      </div>
    );
  }
  const hidden = app.unpublished.includes(session.id);
  const cat = categoryById(session.category);
  const related = app.library.filter((s) => s.category === session.category && s.id !== session.id).slice(0, 3);
  const saved = app.favorites.includes(session.id);
  const offline = app.downloaded.includes(session.id);
  const isLocked = app.locked(session);

  return (
    <div className="lg:grid lg:min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      <div className="relative min-h-[52vh] lg:sticky lg:top-0 lg:h-screen">
        <Cover session={session} className="absolute inset-0 h-full w-full" />
        <span className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/20 lg:bg-gradient-to-r lg:from-transparent lg:to-ink/20" />
        <NavLink to="/library" className="absolute left-5 top-5 text-sm text-parchment">
          Library
        </NavLink>
      </div>
      <div className="px-5 py-8 lg:px-12 lg:py-12">
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold">{cat?.name}</p>
        <h1 className="display mt-3 text-5xl leading-[0.95] lg:text-6xl">{session.title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist">{session.description}</p>
        <div className="mt-6 grid grid-cols-3 gap-3 border-y border-line py-4 text-sm">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-mist">Length</p>
            <p className="mt-1">{formatDuration(session.duration)}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-mist">Access</p>
            <p className="mt-1">{session.free ? "Open" : "Membership"}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-mist">Listens</p>
            <p className="mt-1 tabular-nums">{session.listens.toLocaleString()}</p>
          </div>
        </div>
        <p className="mt-6 max-w-xl text-sm leading-relaxed">{session.note}</p>
        {hidden && <p className="mt-3 text-sm text-gold">This recording is unpublished.</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              if (isLocked) navigate(`/subscribe?next=/session/${session.id}`);
              else app.play(session);
            }}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-parchment px-6 text-ink"
          >
            <Play size={16} />
            {isLocked ? "Listen with membership" : "Play"}
          </button>
          <button
            type="button"
            onClick={() => app.toggleFavorite(session.id)}
            className="min-h-12 rounded-full border border-line px-5 text-sm"
          >
            {saved ? "Saved" : "Save"}
          </button>
          <button
            type="button"
            onClick={() => {
              if (isLocked) navigate("/subscribe");
              else app.toggleDownload(session.id);
            }}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-5 text-sm"
          >
            <Download size={15} />
            {offline ? "Saved offline" : "Offline"}
          </button>
        </div>
        <section className="mt-10 max-w-xl border-t border-line pt-8">
          <h2 className="text-[11px] uppercase tracking-[0.18em] text-mist">How it works</h2>
          <p className="mt-3 text-base leading-relaxed">{session.method}</p>
        </section>
        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="display text-3xl">Also in {cat?.name}</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-3">
              {related.map((s) => (
                <Poster key={s.id} session={s} className="aspect-[3/4]" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export function Saved() {
  const app = useApp();
  const [tab, setTab] = useState<"saved" | "history" | "offline">("saved");
  const saved = app.favorites.map((id) => app.library.find((s) => s.id === id)).filter(Boolean) as Session[];
  const history = app.history.map((id) => app.library.find((s) => s.id === id)).filter(Boolean) as Session[];
  const offline = app.downloaded.map((id) => app.library.find((s) => s.id === id)).filter(Boolean) as Session[];
  const list = tab === "saved" ? saved : tab === "history" ? history : offline;
  const empty =
    tab === "saved"
      ? "Sessions you save will wait here."
      : tab === "history"
        ? "What you listen to will be listed here, most recent first."
        : "Downloads stay on this device for listening without a connection.";

  return (
    <div className="px-5 py-8 lg:px-8">
      <h1 className="display text-5xl lg:text-6xl">Your listening</h1>
      <div className="mt-6 flex gap-2">
        {(
          [
            ["saved", "Saved"],
            ["history", "History"],
            ["offline", "Offline"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`min-h-11 rounded-full px-4 text-sm ${tab === id ? "bg-parchment text-ink" : "border border-line text-mist"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-8">
        {list.length === 0 ? (
          <p className="max-w-md py-16 text-sm text-mist">{empty}</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((s) => (
              <Poster key={s.id} session={s} className="aspect-[3/4]" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function Profile() {
  const app = useApp();
  return (
    <div>
      <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
        <div className="px-5 py-8 lg:px-10 lg:py-12">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold">Profile</p>
          <h1 className="display mt-3 text-6xl leading-none lg:text-7xl">{app.name || "Listener"}</h1>
          <p className="mt-4 max-w-md text-base text-mist">
            {app.intention ? `The library is leaning toward ${categoryById(app.intention)?.name.toLowerCase()}.` : "No focus selected yet."}
          </p>
          <div className="mt-8 grid max-w-lg grid-cols-3 gap-3">
            <Stat label="Saved" value={String(app.favorites.length)} />
            <Stat label="Played" value={String(app.history.length)} />
            <Stat label="Offline" value={String(app.downloaded.length)} />
          </div>
        </div>
        <NavLink to="/subscribe" className="relative min-h-72 overflow-hidden">
          <img src="/covers/room.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute inset-0 bg-ink/55" />
          <span className="absolute inset-0 flex flex-col justify-end p-8">
            <span className="text-[11px] uppercase tracking-[0.18em] text-parchment/70">Membership</span>
            <span className="display mt-2 text-4xl leading-none">
              {app.plan === "annual" ? "Annual" : app.plan === "monthly" ? "Monthly" : "Not yet a member"}
            </span>
            <span className="mt-3 max-w-sm text-sm text-parchment/80">
              {app.plan
                ? "Seven days are included. In the store build, Apple or Google handles the charge."
                : "Two introductions are open. The rest of the rooms are with membership."}
            </span>
          </span>
        </NavLink>
      </div>
      <div className="grid border-t border-line lg:grid-cols-[1fr_280px]">
        <div className="px-5 py-8 lg:px-10">
          <p className="text-[11px] uppercase tracking-[0.18em] text-mist">Shift focus</p>
          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-3">
            {categories.map((c) => {
              const sample = catalog.find((s) => s.category === c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => app.setIntention(c.id)}
                  className={`relative h-32 overflow-hidden text-left ${app.intention === c.id ? "ring-2 ring-gold" : ""}`}
                >
                  {sample && <img src={sample.cover} alt="" className="absolute inset-0 h-full w-full object-cover" />}
                  <span className="absolute inset-0 bg-ink/55" />
                  <span className="absolute bottom-0 p-3 display text-xl leading-none">{c.name}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col justify-between border-t border-line px-5 py-8 lg:border-l lg:border-t-0 lg:px-6">
          <div>
            <p className="text-sm">Gentle reminders</p>
            <p className="mt-2 text-sm text-mist">One nudge in the evening. Never more.</p>
          </div>
          <button
            type="button"
            onClick={() => app.setReminders(!app.reminders)}
            className={`mt-6 min-h-11 rounded-full px-4 text-sm ${app.reminders ? "bg-parchment text-ink" : "border border-line text-mist"}`}
          >
            {app.reminders ? "On" : "Off"}
          </button>
          <NavLink to="/admin" className="mt-8 text-sm text-gold">
            Studio — manage recordings
          </NavLink>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line py-4">
      <p className="display text-3xl">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-mist">{label}</p>
    </div>
  );
}

export function Subscribe() {
  const app = useApp();
  const [params] = useSearchParams();
  const next = params.get("next") || "/";
  const navigate = useNavigate();
  const [done, setDone] = useState<null | "monthly" | "annual">(null);

  function choose(plan: "monthly" | "annual") {
    app.setPlan(plan);
    setDone(plan);
  }

  if (done) {
    return (
      <div className="grid min-h-[70vh] lg:grid-cols-2">
        <div className="relative hidden min-h-full lg:block">
          <img src="/covers/linen.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-center px-6 py-16 lg:px-16">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Welcome</p>
          <h1 className="display mt-3 text-6xl leading-none">The library is open.</h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-mist">
            Your {done} membership includes a 7-day introduction. In the App Store and Google Play build, this confirmation follows their purchase sheet.
          </p>
          <button
            type="button"
            onClick={() => navigate(next)}
            className="mt-8 w-fit min-h-12 rounded-full bg-parchment px-6 text-ink"
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-2">
      <div className="relative min-h-[42vh] lg:min-h-[calc(100vh-4rem)]">
        <img src="/covers/glow.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <span className="absolute inset-0 bg-ink/40" />
        <span className="absolute bottom-0 p-8 lg:p-12">
          <span className="text-[11px] uppercase tracking-[0.22em] text-parchment/80">Membership</span>
          <span className="display mt-3 block max-w-md text-5xl leading-[0.95] lg:text-6xl">Every session. Offline. Yours to return to.</span>
        </span>
      </div>
      <div className="flex flex-col justify-center px-5 py-10 lg:px-12">
        <ul className="space-y-3 text-sm leading-relaxed text-mist">
          <li>The full library, including new recordings as they are published.</li>
          <li>Downloads for listening without a connection.</li>
          <li>Saved sessions, history, and suggestions that follow your focus.</li>
          <li>Billed by Apple or Google. Fortitude does not store a card.</li>
        </ul>
        <button
          type="button"
          onClick={() => choose("annual")}
          className="mt-8 w-full border border-gold bg-panel p-6 text-left"
        >
          <span className="flex items-baseline justify-between">
            <span className="display text-4xl">Annual</span>
            <span className="text-2xl">$99</span>
          </span>
          <span className="mt-2 block text-sm text-mist">7 days free, then $99 a year.</span>
        </button>
        <button
          type="button"
          onClick={() => choose("monthly")}
          className="mt-3 w-full border border-line p-6 text-left"
        >
          <span className="flex items-baseline justify-between">
            <span className="display text-4xl">Monthly</span>
            <span className="text-2xl">$14</span>
          </span>
          <span className="mt-2 block text-sm text-mist">7 days free, then $14 a month.</span>
        </button>
        {app.plan && (
          <button type="button" onClick={() => app.setPlan(null)} className="mt-6 text-sm text-mist">
            End this preview membership
          </button>
        )}
        <p className="mt-6 text-xs leading-relaxed text-mist">This preview does not charge anything.</p>
      </div>
    </div>
  );
}

export function Admin() {
  const app = useApp();
  const all = useAll();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<CategoryId>("stress");
  const [minutes, setMinutes] = useState(12);
  const [notice, setNotice] = useState("");
  const listens = all.reduce((n, s) => n + s.listens, 0);

  return (
    <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
      <div className="px-5 py-8 lg:px-8">
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold">Studio</p>
        <h1 className="display mt-2 text-5xl">Your recordings.</h1>
        <div className="mt-6 grid grid-cols-3 gap-3">
          <Stat label="Sessions" value={String(all.length)} />
          <Stat label="Listens" value={String(listens)} />
          <Stat label="Saves" value={String(app.favorites.length)} />
        </div>
        <ul className="mt-8">
          {all.map((s) => {
            const live = !app.unpublished.includes(s.id);
            return (
              <li key={s.id} className="grid grid-cols-[72px_1fr_auto] items-center gap-4 border-b border-line py-4">
                <Cover session={s} className="h-16 w-[72px]" />
                <div className="min-w-0">
                  <p className="truncate display text-2xl leading-none">{s.title}</p>
                  <p className="mt-2 text-xs text-mist">
                    {categoryById(s.category)?.name} · {s.listens.toLocaleString()} listens
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => app.togglePublished(s.id)}
                  className={`min-h-11 rounded-full px-4 text-sm ${live ? "bg-parchment text-ink" : "border border-line text-mist"}`}
                >
                  {live ? "Published" : "Held"}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <form
        className="border-t border-line px-5 py-8 lg:sticky lg:top-0 lg:h-fit lg:border-l lg:border-t-0 lg:px-8"
        onSubmit={(e) => {
          e.preventDefault();
          app.addSession({ title, category, description, duration: Math.max(1, minutes) * 60 });
          setTitle("");
          setDescription("");
          setNotice("Added to the library as published.");
        }}
      >
        <h2 className="display text-4xl">Add a session</h2>
        <p className="mt-2 text-sm text-mist">It appears in the library the moment you publish.</p>
        <label className="mt-6 block text-sm text-mist">
          Title
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 w-full border-b border-line bg-transparent py-3 text-parchment outline-none"
          />
        </label>
        <label className="mt-4 block text-sm text-mist">
          Category
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as CategoryId)}
            className="mt-1 w-full border-b border-line bg-ink py-3 outline-none"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="mt-4 block text-sm text-mist">
          Description
          <textarea
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="mt-1 w-full resize-none border-b border-line bg-transparent py-3 outline-none"
          />
        </label>
        <label className="mt-4 block text-sm text-mist">
          Length in minutes
          <input
            type="number"
            min={1}
            max={90}
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))}
            className="mt-1 w-full border-b border-line bg-transparent py-3 outline-none"
          />
        </label>
        <button type="submit" className="mt-6 min-h-12 rounded-full bg-parchment px-6 text-ink">
          Publish to library
        </button>
        {notice && <p className="mt-3 text-sm text-gold">{notice}</p>}
      </form>
    </div>
  );
}
