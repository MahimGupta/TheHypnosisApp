import { BrowserRouter, Routes, Route, NavLink, useLocation } from "react-router-dom";
import { AppProvider, useApp } from "./context";
import { categories, sessions, formatDuration } from "./data";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

function SessionCard({ session, compact = false }: { session: typeof sessions[0]; compact?: boolean }) {
  const { playSession, favorites, toggleFavorite } = useApp();
  const cat = categories.find((c) => c.id === session.category);
  const isFav = favorites.includes(session.id);

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`relative overflow-hidden rounded-2xl bg-surface border border-white/5 ${compact ? "min-w-[200px]" : ""}`}
      style={{ background: "var(--surface)" }}
    >
      <div
        className="h-28 w-full"
        style={{
          background: `linear-gradient(135deg, ${session.coverHue}22, ${session.coverHue}44)`,
        }}
      />
      <div className="p-4">
        <div className="text-xs uppercase tracking-wider text-white/50 mb-1">{cat?.name}</div>
        <h3 className="font-medium text-base leading-tight mb-1">{session.title}</h3>
        <div className="text-sm text-white/60">{formatDuration(session.duration)}</div>
        <div className="mt-3 flex items-center gap-2">
          <button
            onClick={() => playSession(session)}
            className="flex-1 rounded-full bg-accent/20 text-accent text-sm py-2 font-medium hover:bg-accent/30 transition"
          >
            Play
          </button>
          <button
            onClick={() => toggleFavorite(session.id)}
            className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-lg"
            aria-label={isFav ? "Remove favorite" : "Add favorite"}
          >
            {isFav ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function MiniPlayer() {
  const { currentSession, isPlaying, togglePlay, progress, closePlayer } = useApp();
  if (!currentSession) return null;
  const pct = (progress / currentSession.duration) * 100;

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-16 left-0 right-0 z-40 px-3"
    >
      <div className="glass rounded-2xl p-3 flex items-center gap-3 shadow-xl">
        <div
          className="w-12 h-12 rounded-xl"
          style={{ background: `linear-gradient(135deg, ${currentSession.coverHue}55, ${currentSession.coverHue}aa)` }}
        />
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium truncate">{currentSession.title}</div>
          <div className="h-1 bg-white/10 rounded-full mt-1 overflow-hidden">
            <div className="h-full bg-accent" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <button onClick={togglePlay} className="w-10 h-10 rounded-full bg-accent text-bg flex items-center justify-center text-lg font-bold">
          {isPlaying ? "❚❚" : "▶"}
        </button>
        <button onClick={closePlayer} className="text-white/40 text-xl px-1">×</button>
      </div>
    </motion.div>
  );
}

function BottomNav() {
  
  const links = [
    { to: "/", label: "Home", icon: "⌂" },
    { to: "/library", label: "Library", icon: "☰" },
    { to: "/favorites", label: "Saved", icon: "♥" },
    { to: "/profile", label: "Profile", icon: "◉" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-white/10">
      <div className="flex justify-around py-2 max-w-lg mx-auto">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-1 text-xs ${isActive ? "text-accent" : "text-white/50"}`
            }
          >
            <span className="text-lg">{l.icon}</span>
            {l.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

function Home() {
  const featured = sessions.filter((s) => s.featured);
  const { playSession } = useApp();

  return (
    <div className="pb-32 px-4 pt-6 max-w-lg mx-auto">
      <header className="mb-8">
        <div className="text-sm text-accent tracking-widest uppercase">Fortitude Healing</div>
        <h1 className="text-3xl font-light mt-1">Your space for guided hypnosis</h1>
        <p className="text-white/60 mt-2 text-sm leading-relaxed">
          Original sessions by Beyza Haddock. Calm, empowering, and designed for lasting change.
        </p>
      </header>

      <section className="mb-8">
        <h2 className="text-lg font-medium mb-3">Today’s session</h2>
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="relative overflow-hidden rounded-3xl p-6"
          style={{ background: "linear-gradient(135deg, #1c2540, #2a3a5c)" }}
        >
          <div className="text-xs text-accent mb-2">Featured</div>
          <h3 className="text-xl font-medium mb-1">{featured[0]?.title}</h3>
          <p className="text-sm text-white/70 mb-4">{featured[0]?.description.slice(0, 90)}…</p>
          <button
            onClick={() => featured[0] && playSession(featured[0])}
            className="rounded-full bg-accent text-bg px-6 py-2.5 text-sm font-medium"
          >
            Begin
          </button>
        </motion.div>
      </section>

      <section className="mb-8">
        <h2 className="text-lg font-medium mb-3">Categories</h2>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((c) => (
            <NavLink
              key={c.id}
              to={`/library?cat=${c.id}`}
              className="flex-shrink-0 rounded-2xl px-4 py-3 border border-white/10"
              style={{ background: `${c.hue}15` }}
            >
              <div className="text-sm font-medium">{c.name}</div>
              <div className="text-xs text-white/50 mt-0.5">{c.description}</div>
            </NavLink>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-medium mb-3">Recommended for you</h2>
        <div className="grid gap-4">
          {sessions.slice(0, 3).map((s) => (
            <SessionCard key={s.id} session={s} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Library() {
  const [filter, setFilter] = useState<string | null>(null);
  const params = new URLSearchParams(useLocation().search);
  const catParam = params.get("cat");
  const active = filter || catParam;
  const filtered = active ? sessions.filter((s) => s.category === active) : sessions;

  return (
    <div className="pb-32 px-4 pt-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-light mb-4">Library</h1>
      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
        <button
          onClick={() => setFilter(null)}
          className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap ${!active ? "bg-accent text-bg" : "bg-white/5"}`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setFilter(c.id)}
            className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap ${active === c.id ? "bg-accent text-bg" : "bg-white/5"}`}
          >
            {c.name}
          </button>
        ))}
      </div>
      <div className="grid gap-4">
        {filtered.map((s) => (
          <SessionCard key={s.id} session={s} />
        ))}
      </div>
    </div>
  );
}

function Favorites() {
  const { favorites, history } = useApp();
  const favSessions = sessions.filter((s) => favorites.includes(s.id));
  const histSessions = history.map((id) => sessions.find((s) => s.id === id)).filter(Boolean) as typeof sessions;

  return (
    <div className="pb-32 px-4 pt-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-light mb-6">Saved & History</h1>
      <section className="mb-8">
        <h2 className="text-lg mb-3">Favorites</h2>
        {favSessions.length === 0 ? (
          <p className="text-white/50 text-sm">Sessions you save will appear here.</p>
        ) : (
          <div className="grid gap-4">{favSessions.map((s) => <SessionCard key={s.id} session={s} />)}</div>
        )}
      </section>
      <section>
        <h2 className="text-lg mb-3">Listening history</h2>
        {histSessions.length === 0 ? (
          <p className="text-white/50 text-sm">Your recent sessions will show here.</p>
        ) : (
          <div className="grid gap-3">
            {histSessions.slice(0, 5).map((s) => (
              <div key={s.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                <div className="w-10 h-10 rounded-lg" style={{ background: s.coverHue + "55" }} />
                <div className="flex-1">
                  <div className="text-sm font-medium">{s.title}</div>
                  <div className="text-xs text-white/50">{formatDuration(s.duration)}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function Profile() {
  const { subscribed, setSubscribed, downloaded } = useApp();
  const [showPaywall, setShowPaywall] = useState(false);

  return (
    <div className="pb-32 px-4 pt-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-light mb-6">Profile</h1>
      <div className="rounded-2xl p-5 bg-surface border border-white/5 mb-6">
        <div className="text-sm text-white/50">Subscription</div>
        <div className="text-lg mt-1">{subscribed ? "Premium · Annual" : "Free trial available"}</div>
        <button
          onClick={() => setShowPaywall(true)}
          className="mt-4 w-full rounded-full bg-accent text-bg py-2.5 text-sm font-medium"
        >
          {subscribed ? "Manage subscription" : "View plans"}
        </button>
      </div>

      <div className="rounded-2xl p-5 bg-surface border border-white/5 mb-6">
        <div className="text-sm text-white/50 mb-2">Offline downloads</div>
        <div className="text-sm">{downloaded.length} sessions saved for offline listening</div>
      </div>

      <NavLink to="/admin" className="block text-center text-sm text-accent py-3">
        Admin dashboard →
      </NavLink>

      <AnimatePresence>
        {showPaywall && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 flex items-end justify-center p-4"
            onClick={() => setShowPaywall(false)}
          >
            <motion.div
              initial={{ y: 200 }}
              animate={{ y: 0 }}
              exit={{ y: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-surface p-6 border border-white/10"
            >
              <h2 className="text-xl font-medium mb-2">Unlock the full library</h2>
              <p className="text-sm text-white/70 mb-5">
                Access every guided hypnosis session, offline downloads, and new releases.
              </p>
              <div className="space-y-3 mb-6">
                <div className="rounded-2xl border border-accent/40 p-4 bg-accent/5">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">Annual</div>
                      <div className="text-xs text-white/50">Best value · 7-day free trial</div>
                    </div>
                    <div className="text-lg">$99.99</div>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">Monthly</div>
                      <div className="text-xs text-white/50">Flexible · cancel anytime</div>
                    </div>
                    <div className="text-lg">$12.99</div>
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  setSubscribed(true);
                  setShowPaywall(false);
                }}
                className="w-full rounded-full bg-accent text-bg py-3 font-medium"
              >
                Start free trial
              </button>
              <button onClick={() => setShowPaywall(false)} className="w-full mt-2 text-sm text-white/50 py-2">
                Not now
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Admin() {
  return (
    <div className="pb-32 px-4 pt-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-light mb-2">Admin</h1>
      <p className="text-sm text-white/60 mb-6">Manage your content independently.</p>
      <div className="space-y-3">
        {sessions.map((s) => (
          <div key={s.id} className="flex items-center gap-3 p-3 rounded-xl bg-surface border border-white/5">
            <div className="w-10 h-10 rounded-lg" style={{ background: s.coverHue + "55" }} />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{s.title}</div>
              <div className="text-xs text-white/50">{categories.find((c) => c.id === s.category)?.name}</div>
            </div>
            <div className="text-xs text-white/40">Published</div>
          </div>
        ))}
      </div>
      <button className="mt-6 w-full rounded-full border border-accent/40 text-accent py-3 text-sm">
        + Upload new session
      </button>
      <NavLink to="/profile" className="block text-center text-sm text-white/50 mt-4">
        ← Back to profile
      </NavLink>
    </div>
  );
}

function PlayerOverlay() {
  const { currentSession, isPlaying, togglePlay, progress, closePlayer, toggleFavorite, favorites, toggleDownload, downloaded } = useApp();
  if (!currentSession) return null;
  const pct = (progress / currentSession.duration) * 100;
  const isFav = favorites.includes(currentSession.id);
  const isDl = downloaded.includes(currentSession.id);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        className="fixed inset-0 z-50 bg-bg flex flex-col"
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background: `radial-gradient(circle at 50% 30%, ${currentSession.coverHue}66, transparent 60%)`,
          }}
        />
        <div className="relative flex-1 flex flex-col p-6 max-w-lg mx-auto w-full">
          <div className="flex justify-between items-center mb-8">
            <button onClick={closePlayer} className="text-white/60 text-2xl">↓</button>
            <div className="text-xs tracking-widest uppercase text-white/40">Now playing</div>
            <div className="w-8" />
          </div>

          <div className="flex-1 flex flex-col items-center justify-center">
            <motion.div
              animate={{ scale: isPlaying ? [1, 1.05, 1] : 1 }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-48 h-48 rounded-full mb-8"
              style={{
                background: `radial-gradient(circle, ${currentSession.coverHue}aa, ${currentSession.coverHue}22)`,
                boxShadow: `0 0 60px ${currentSession.coverHue}44`,
              }}
            />
            <h2 className="text-2xl font-light text-center mb-1">{currentSession.title}</h2>
            <p className="text-sm text-white/60 text-center max-w-xs">{currentSession.description}</p>
          </div>

          <div className="mt-auto">
            <div className="mb-4">
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-accent" style={{ width: `${pct}%` }} />
              </div>
              <div className="flex justify-between text-xs text-white/40 mt-1">
                <span>{formatDuration(progress)}</span>
                <span>{formatDuration(currentSession.duration)}</span>
              </div>
            </div>
            <div className="flex items-center justify-center gap-6 mb-6">
              <button onClick={() => toggleFavorite(currentSession.id)} className="text-2xl">
                {isFav ? "♥" : "♡"}
              </button>
              <button
                onClick={togglePlay}
                className="w-16 h-16 rounded-full bg-accent text-bg flex items-center justify-center text-2xl font-bold"
              >
                {isPlaying ? "❚❚" : "▶"}
              </button>
              <button onClick={() => toggleDownload(currentSession.id)} className="text-xl">
                {isDl ? "↓✓" : "↓"}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      {children}
      <MiniPlayer />
      <BottomNav />
      <PlayerOverlay />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/library" element={<Library />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}
