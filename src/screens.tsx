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
import { Cover, SessionRow } from "./ui";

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
    <div className="mx-auto flex min-h-full max-w-xl flex-col px-6 py-10">
      <p className="text-[11px] uppercase tracking-[0.24em] text-gold">Fortitude Healing</p>
      <h1 className="display mt-4 text-5xl leading-[0.95]">A private library of guided hypnosis.</h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-mist">
        Original sessions by Beyza Haddock. Choose what you came for. You can change it later.
      </p>
      <label className="mt-10 block text-sm text-mist">
        What should we call you
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Optional"
          className="mt-2 w-full border-b border-line bg-transparent py-3 text-lg text-parchment outline-none placeholder:text-mist/50"
        />
      </label>
      <div className="mt-8 grid gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setIntention(c.id)}
            className={`rounded-2xl border px-4 py-4 text-left ${
              intention === c.id ? "border-gold bg-panel" : "border-line"
            }`}
          >
            <span className="block text-sm">{c.name}</span>
            <span className="mt-1 block text-sm text-mist">{c.line}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => complete({ intention, name })}
        className="mt-8 min-h-12 rounded-full bg-parchment text-ink"
      >
        Enter the library
      </button>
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

  return (
    <div>
      <header>
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold">{hello}{app.name ? `, ${app.name}` : ""}</p>
        <h1 className="display mt-3 text-5xl leading-[0.95] lg:text-6xl">Listen when you are ready.</h1>
      </header>

      {today && (
        <NavLink to={`/session/${today.id}`} className="mt-8 block overflow-hidden rounded-3xl border border-line">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <Cover session={today} className="h-56 w-full lg:h-full" />
            <div className="flex flex-col justify-between p-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-mist">Today</p>
                <h2 className="display mt-2 text-4xl leading-none">{today.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-mist">{today.description}</p>
              </div>
              <p className="mt-6 text-sm text-gold">{formatDuration(today.duration)} · Begin</p>
            </div>
          </div>
        </NavLink>
      )}

      {continueSession && (
        <section className="mt-10">
          <h2 className="text-[11px] uppercase tracking-[0.2em] text-mist">Continue</h2>
          <SessionRow session={continueSession} />
        </section>
      )}

      <section className="mt-10">
        <div className="flex items-end justify-between">
          <h2 className="display text-3xl">Suggested for you</h2>
          <NavLink to="/library" className="text-sm text-gold">
            All sessions
          </NavLink>
        </div>
        <p className="mt-2 text-sm text-mist">
          {app.intention
            ? `Leaning toward ${categoryById(app.intention)?.name.toLowerCase()}.`
            : "A short selection from the current library."}
        </p>
        {recommended.map((s) => (
          <SessionRow key={s.id} session={s} />
        ))}
      </section>

      <section className="mt-12">
        <h2 className="display text-3xl">{series.title}</h2>
        <p className="mt-2 max-w-md text-sm text-mist">{series.line}</p>
        <ol className="mt-4">
          {program.map((s, i) => (
            <li key={s.id} className="flex items-baseline gap-4 border-b border-line py-3">
              <span className="w-6 text-sm text-gold">0{i + 1}</span>
              <NavLink to={`/session/${s.id}`} className="display text-2xl">
                {s.title}
              </NavLink>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12 grid gap-3 sm:grid-cols-2">
        {categories.map((c) => (
          <NavLink key={c.id} to={`/library?cat=${c.id}`} className="rounded-2xl border border-line p-4 hover:border-gold/50">
            <p className="text-sm">{c.name}</p>
            <p className="mt-2 text-sm leading-relaxed text-mist">{c.line}</p>
          </NavLink>
        ))}
      </section>
    </div>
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
    <div>
      <h1 className="display text-5xl">The library</h1>
      <p className="mt-3 max-w-md text-sm text-mist">
        Sessions organized by what they are for. Search by feeling, not by jargon.
      </p>
      <label className="mt-6 flex items-center gap-3 border-b border-line py-3">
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
      <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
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
      <div className="mt-4">
        {filtered.length === 0 ? (
          <p className="py-10 text-sm text-mist">Nothing matches that yet. Try another word, or clear the filter.</p>
        ) : (
          filtered.map((s) => <SessionRow key={s.id} session={s} />)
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
    <div>
      <NavLink to="/library" className="text-sm text-mist">
        Library
      </NavLink>
      <div className="mt-4 overflow-hidden rounded-3xl border border-line">
        <Cover session={session} className="h-72 w-full" />
      </div>
      <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-gold">{cat?.name}</p>
      <h1 className="display mt-2 text-5xl leading-none">{session.title}</h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-mist">{session.description}</p>
      <p className="mt-3 text-sm text-parchment/80">{formatDuration(session.duration)} · {session.note}</p>
      {hidden && <p className="mt-3 text-sm text-gold">This recording is unpublished.</p>}
      <div className="mt-6 flex flex-wrap gap-3">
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
      <section className="mt-10 max-w-xl">
        <h2 className="text-[11px] uppercase tracking-[0.18em] text-mist">How it works</h2>
        <p className="mt-2 text-sm leading-relaxed">{session.method}</p>
      </section>
      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="display text-3xl">Also in {cat?.name}</h2>
          {related.map((s) => (
            <SessionRow key={s.id} session={s} />
          ))}
        </section>
      )}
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
    <div>
      <h1 className="display text-5xl">Your listening</h1>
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
      <div className="mt-4">
        {list.length === 0 ? <p className="py-8 text-sm text-mist">{empty}</p> : list.map((s) => <SessionRow key={s.id} session={s} />)}
      </div>
    </div>
  );
}

export function Profile() {
  const app = useApp();
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.2em] text-gold">Profile</p>
      <h1 className="display mt-2 text-5xl">{app.name || "Listener"}</h1>
      <p className="mt-3 max-w-md text-sm text-mist">
        {app.intention ? `Current focus: ${categoryById(app.intention)?.name}.` : "No focus selected."} Change it any time.
      </p>
      <div className="mt-8 rounded-3xl border border-line p-6">
        <p className="text-[11px] uppercase tracking-[0.18em] text-mist">Membership</p>
        <p className="display mt-2 text-3xl">
          {app.plan === "annual" ? "Annual" : app.plan === "monthly" ? "Monthly" : "Not yet a member"}
        </p>
        <p className="mt-2 text-sm text-mist">
          {app.plan
            ? "A 7-day introduction is included. Billing would run through Apple or Google in the finished app."
            : "Two introduction sessions are open. The rest of the library is with membership."}
        </p>
        <NavLink to="/subscribe" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-parchment px-5 text-sm text-ink">
          {app.plan ? "Manage plan" : "View plans"}
        </NavLink>
      </div>
      <div className="mt-4 flex items-center justify-between rounded-2xl border border-line px-5 py-4">
        <div>
          <p className="text-sm">Gentle reminders</p>
          <p className="text-sm text-mist">A quiet nudge in the evening. Never more than one.</p>
        </div>
        <button
          type="button"
          onClick={() => app.setReminders(!app.reminders)}
          className={`min-h-11 rounded-full px-4 text-sm ${app.reminders ? "bg-parchment text-ink" : "border border-line text-mist"}`}
        >
          {app.reminders ? "On" : "Off"}
        </button>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
        <Stat label="Saved" value={String(app.favorites.length)} />
        <Stat label="Played" value={String(app.history.length)} />
        <Stat label="Offline" value={String(app.downloaded.length)} />
      </div>
      <div className="mt-8">
        <p className="text-[11px] uppercase tracking-[0.18em] text-mist">Shift focus</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => app.setIntention(c.id)}
              className={`min-h-11 rounded-full px-4 text-sm ${
                app.intention === c.id ? "bg-parchment text-ink" : "border border-line text-mist"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
      <NavLink to="/admin" className="mt-10 inline-block text-sm text-gold">
        Studio — manage recordings
      </NavLink>
      <p className="mt-6 max-w-md text-xs leading-relaxed text-mist">
        Design preview for Fortitude Healing. Playback, membership, and uploads are simulated on this device. The finished product keeps your recordings, your brand, and the source.
      </p>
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
      <div className="max-w-lg">
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Welcome</p>
        <h1 className="display mt-3 text-5xl leading-none">The library is open.</h1>
        <p className="mt-4 text-sm leading-relaxed text-mist">
          Your {done} membership includes a 7-day introduction. In the App Store and Google Play build, this confirmation follows their purchase sheet. You can cancel there before the trial ends.
        </p>
        <button
          type="button"
          onClick={() => navigate(next)}
          className="mt-8 min-h-12 rounded-full bg-parchment px-6 text-ink"
        >
          Continue
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-lg">
      <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Membership</p>
      <h1 className="display mt-3 text-5xl leading-[0.95]">Every session. Offline. Yours to return to.</h1>
      <ul className="mt-6 space-y-2 text-sm text-mist">
        <li>The full library, including new recordings as they are published.</li>
        <li>Downloads for listening without a connection.</li>
        <li>Saved sessions, history, and suggestions that follow your focus.</li>
        <li>Billed by Apple or Google. Fortitude does not store a card.</li>
      </ul>
      <button
        type="button"
        onClick={() => choose("annual")}
        className="mt-8 w-full rounded-3xl border border-gold bg-panel p-5 text-left"
      >
        <span className="flex items-baseline justify-between">
          <span className="display text-3xl">Annual</span>
          <span className="text-lg">$99</span>
        </span>
        <span className="mt-2 block text-sm text-mist">7 days free, then $99 a year. The considered choice.</span>
      </button>
      <button
        type="button"
        onClick={() => choose("monthly")}
        className="mt-3 w-full rounded-3xl border border-line p-5 text-left"
      >
        <span className="flex items-baseline justify-between">
          <span className="display text-3xl">Monthly</span>
          <span className="text-lg">$14</span>
        </span>
        <span className="mt-2 block text-sm text-mist">7 days free, then $14 a month. Cancel any time in the store.</span>
      </button>
      {app.plan && (
        <button type="button" onClick={() => app.setPlan(null)} className="mt-6 text-sm text-mist">
          End this preview membership
        </button>
      )}
      <p className="mt-6 text-xs leading-relaxed text-mist">
        Restore purchases will live here in the store build. This preview does not charge anything.
      </p>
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
    <div>
      <p className="text-[11px] uppercase tracking-[0.2em] text-gold">Studio</p>
      <h1 className="display mt-2 text-5xl">Your recordings.</h1>
      <p className="mt-3 max-w-md text-sm text-mist">
        Publish, hold, and add sessions without waiting on anyone else. Numbers below are sample listening counts for the meeting.
      </p>
      <div className="mt-6 grid grid-cols-3 gap-3">
        <Stat label="Sessions" value={String(all.length)} />
        <Stat label="Listens" value={String(listens)} />
        <Stat label="Saves" value={String(app.favorites.length)} />
      </div>
      <ul className="mt-8">
        {all.map((s) => {
          const live = !app.unpublished.includes(s.id);
          return (
            <li key={s.id} className="flex items-center gap-4 border-b border-line py-4">
              <Cover session={s} className="h-14 w-14 rounded-md" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm">{s.title}</p>
                <p className="text-xs text-mist">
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
      <form
        className="mt-10 max-w-lg"
        onSubmit={(e) => {
          e.preventDefault();
          app.addSession({ title, category, description, duration: Math.max(1, minutes) * 60 });
          setTitle("");
          setDescription("");
          setNotice("Added to the library as published.");
        }}
      >
        <h2 className="display text-3xl">Add a session</h2>
        <label className="mt-4 block text-sm text-mist">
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
            rows={3}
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
