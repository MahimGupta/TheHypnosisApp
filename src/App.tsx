import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppProvider, useApp } from "./context";
import { Shell } from "./ui";
import { Admin, Home, Library, Profile, Saved, SessionPage, Subscribe, Welcome } from "./screens";

function Ambience() {
  const { playing } = useApp();
  useEffect(() => {
    if (!playing) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);
    const oscs = [98, 146, 196].map((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.value = i === 0 ? 0.045 : 0.02;
      osc.connect(gain);
      gain.connect(master);
      osc.start();
      return osc;
    });
    const now = ctx.currentTime;
    master.gain.exponentialRampToValueAtTime(0.04, now + 1.2);
    return () => {
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), t);
      master.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
      window.setTimeout(() => {
        oscs.forEach((o) => o.stop());
        ctx.close();
      }, 450);
    };
  }, [playing]);
  return null;
}

function Gate() {
  const { onboarded } = useApp();
  if (!onboarded) return <Welcome />;
  return (
    <Shell>
      <Ambience />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/library" element={<Library />} />
        <Route path="/session/:id" element={<SessionPage />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/subscribe" element={<Subscribe />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Shell>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Gate />
      </BrowserRouter>
    </AppProvider>
  );
}
