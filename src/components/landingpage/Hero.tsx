import React, { useEffect, useRef, useState } from "react";

// Sample data: replace with real listings from your feed.
const SIGNALS = [
  { role: "Frontend Developer", meta: "Remote, React" },
  { role: "Backend Engineer", meta: "Remote, Node.js" },
  { role: "Full-stack Developer", meta: "Hybrid, TypeScript" },
  { role: "DevOps Engineer", meta: "Remote, AWS" },
];

// Blip positions, clockwise from the top: 45°, 135°, 225°, 315°
const BLIPS = [
  { x: 74, y: 26 },
  { x: 74, y: 74 },
  { x: 26, y: 74 },
  { x: 26, y: 26 },
];

type HeroProps = { onGetStarted?: () => void; onExplore?: () => void };

const css = `
@import url('https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700&family=Sora:wght@400;500;600&display=swap');
.fx { font-family: Sora, system-ui, sans-serif; --mx: 70%; --my: 35%; }
.fx-display { font-family: Unbounded, Sora, system-ui, sans-serif; }
.fx-floor {
  position: absolute; left: -50%; right: -50%; bottom: 0; height: 45%;
  background-image: linear-gradient(to right, rgba(255,106,61,.28) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,106,61,.28) 1px, transparent 1px);
  background-size: 56px 56px;
  transform: perspective(420px) rotateX(62deg); transform-origin: bottom;
  -webkit-mask-image: linear-gradient(to top, #000, transparent);
  mask-image: linear-gradient(to top, #000, transparent);
  animation: fx-run 3s linear infinite;
}
.fx-line { display: block; animation: fx-in .9s cubic-bezier(.2,.8,.2,1) both; }
.fx-ping { animation: fx-ping 2.6s ease-out infinite; }
.fx-lock { animation: fx-in .5s ease both; }
@keyframes fx-run { to { background-position: 0 56px; } }
@keyframes fx-in { from { opacity: 0; transform: translateY(24px); filter: blur(10px); } }
@keyframes fx-ping { from { transform: scale(1); opacity: .8; } to { transform: scale(3.5); opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .fx *, .fx *::before { animation: none !important; transition: none !important; }
}
`;

const Hero = ({ onGetStarted, onExplore }: HeroProps) => {
  const ref = useRef<HTMLElement>(null);
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = tick % SIGNALS.length;
  const signal = SIGNALS[active];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduced) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 2600);
    return () => window.clearInterval(id);
  }, [paused]);

  // Always sweep clockwise to the chosen blip
  const select = (i: number) =>
    setTick((t) => t + ((i - (t % SIGNALS.length) + SIGNALS.length) % SIGNALS.length));

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section
      ref={ref}
      onPointerMove={onMove}
      className="fx relative w-full min-h-screen overflow-hidden bg-black text-white flex items-center"
    >
      <style>{css}</style>

      {/* Cursor spotlight and moving horizon */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "radial-gradient(600px circle at var(--mx) var(--my), rgba(150,22,20,.35), transparent 65%)" }}
      />
      <div aria-hidden className="fx-floor" />

      <div className="relative w-full max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <h1 className="fx-display text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight">
            <span className="fx-line">Find real job</span>
            <span className="fx-line" style={{ animationDelay: ".12s" }}>opportunities</span>
            <span
              className="fx-line text-transparent"
              style={{ animationDelay: ".24s", WebkitTextStroke: "1.5px #ff8a5c" }}
            >
              faster.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-lg leading-relaxed text-stone-300">
            Fluxa aggregates hiring signals from multiple sources into one clean,
            personalized feed built for developers.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={onGetStarted}
              className="rounded-full bg-gradient-to-r from-[#6B0B0C] to-[#C2361C] px-8 py-4 font-semibold shadow-[0_0_35px_rgba(194,54,28,.45)] transition hover:-translate-y-0.5 hover:shadow-[0_0_55px_rgba(255,106,61,.7)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff8a5c]"
            >
              Get Started
            </button>
            <button
              type="button"
              onClick={onExplore}
              className="rounded-full border border-[#8a3a18] px-8 py-4 text-stone-200 transition hover:border-[#ff8a5c] hover:bg-[#ff6a3d]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff8a5c]"
            >
              Explore Jobs
            </button>
          </div>

          <p className="mt-7 text-sm text-stone-500">
            Built for developers. No noise. Just opportunities.
          </p>
        </div>

        {/* Signal radar */}
        <div
          className="mx-auto w-full max-w-md"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="relative aspect-square rounded-full border border-[#8a3a18] bg-[#1a0806]/70 shadow-[0_0_100px_rgba(150,22,20,.4),inset_0_0_70px_rgba(150,22,20,.35)]">
            {[16, 32].map((n) => (
              <div
                key={n}
                aria-hidden
                className="absolute rounded-full border border-[#642409]"
                style={{ inset: `${n}%` }}
              />
            ))}
            <div aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-[#642409]/60" />
            <div aria-hidden className="absolute inset-y-0 left-1/2 w-px bg-[#642409]/60" />

            {/* Sweep turns to lock onto the active signal */}
            <div
              aria-hidden
              className="absolute inset-0 rounded-full transition-transform duration-1000 ease-in-out"
              style={{
                transform: `rotate(${45 + tick * 90}deg)`,
                background: "conic-gradient(from 270deg, transparent, rgba(255,106,61,.55) 90deg, transparent 90deg)",
              }}
            />

            {BLIPS.map((b, i) => (
              <button
                key={SIGNALS[i].role}
                type="button"
                aria-label={`Show ${SIGNALS[i].role}`}
                aria-pressed={i === active}
                onClick={() => select(i)}
                onPointerEnter={() => select(i)}
                className="absolute h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full grid place-items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                style={{ left: `${b.x}%`, top: `${b.y}%` }}
              >
                {i === active && (
                  <span aria-hidden className="fx-ping absolute h-4 w-4 rounded-full bg-[#ff8a5c]" />
                )}
                <span
                  className={`relative rounded-full transition-all duration-500 ${
                    i === active ? "h-4 w-4 bg-[#ffd2bd] shadow-[0_0_20px_#ff6a3d]" : "h-2.5 w-2.5 bg-[#a8431f]"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Locked signal */}
          <div className="relative -mt-8 mx-4 rounded-2xl border border-[#8a3a18] bg-black/80 p-5 backdrop-blur-md">
            <div key={active} className="fx-lock">
              <p className="fx-display text-base font-medium">{signal.role}</p>
              <p className="mt-2 text-sm text-stone-400">{signal.meta}</p>
            </div>
            <p className="mt-3 text-xs text-[#ff8a5c]">Sample signal</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;