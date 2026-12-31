import React, { useEffect, useRef, useState } from "react";
import { SlidersHorizontal, Globe, CheckCircle } from "lucide-react";

const STEPS = [
  { icon: SlidersHorizontal, title: "Set Your Preferences", text: "Choose your role, skills, and job interests." },
  { icon: Globe, title: "We Aggregate Opportunities", text: "Fluxa collects job signals from multiple sources in real time." },
  { icon: CheckCircle, title: "Discover & Track", text: "Explore opportunities, save jobs, and track your applications." },
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700&family=Sora:wght@400;500;600&display=swap');
.fxs { font-family: Sora, system-ui, sans-serif; }
.fxs-display { font-family: Unbounded, Sora, system-ui, sans-serif; }
.fxs-orbit { animation: fxs-spin 6s linear infinite; }
@keyframes fxs-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .fxs * { animation: none !important; transition: none !important; }
}
`;

const Section = () => {
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const [reached, setReached] = useState(-1);

  // Each step switches on once it scrolls into the upper part of the screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = items.current.indexOf(e.target as HTMLLIElement);
          setReached((r) => Math.max(r, i));
        }),
      { rootMargin: "0px 0px -25% 0px" }
    );
    items.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="fxs relative w-full overflow-hidden bg-black px-6 py-24">
      <style>{css}</style>

      <div className="mx-auto max-w-3xl text-center">
        <h2 className="fxs-display text-3xl font-bold text-white md:text-5xl">How Fluxa works</h2>
        <p className="mt-6 text-stone-400">
          A simple system designed to help you discover and track opportunities efficiently.
        </p>
      </div>

      <ol className="mx-auto mt-20 max-w-3xl">
        {STEPS.map(({ icon: Icon, title, text }, i) => {
          const on = i <= reached;
          return (
            <li key={title} ref={(el) => { items.current[i] = el; }} className="relative flex gap-6 pb-20 last:pb-0 sm:gap-10">
              {/* Signal line to the next step */}
              {i < STEPS.length - 1 && (
                <span aria-hidden className="absolute bottom-0 left-10 top-20 w-[2px] -translate-x-1/2 bg-[#2D120D]">
                  <span
                    className="block w-full bg-gradient-to-b from-[#C2361C] to-[#ff8a5c] shadow-[0_0_14px_#ff6a3d] transition-all duration-1000"
                    style={{ height: reached > i ? "100%" : on ? "50%" : "0%" }}
                  />
                </span>
              )}

              <span className="relative grid h-20 w-20 shrink-0 place-items-center">
                {on && (
                  <span aria-hidden className="fxs-orbit absolute inset-0 rounded-full border border-[#642409]">
                    <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-[#ffd2bd] shadow-[0_0_12px_#ff6a3d]" />
                  </span>
                )}
                <span
                  className={`grid h-14 w-14 place-items-center rounded-full border transition-all duration-700 ${
                    on
                      ? "border-[#ff8a5c] bg-[#6B0B0C] text-white shadow-[0_0_35px_rgba(255,106,61,.6)]"
                      : "border-[#642409] bg-black text-stone-600"
                  }`}
                >
                  <Icon aria-hidden className="h-6 w-6" />
                </span>
              </span>

              <div className={`pt-4 transition-all duration-700 ${on ? "translate-x-0 opacity-100" : "translate-x-6 opacity-40"}`}>
                <h3 className="fxs-display text-lg font-medium text-white sm:text-2xl">{title}</h3>
                <p className="mt-3 max-w-md text-stone-400">{text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export default Section;