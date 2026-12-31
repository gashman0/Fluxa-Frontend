import React, { useState } from "react";

// Sample data for the demos
const JOBS = [
  { role: "Frontend Developer", skill: "React" },
  { role: "Backend Engineer", skill: "Node.js" },
  { role: "Platform Engineer", skill: "AWS" },
];
const STAGES = ["Discovered", "Applied", "Interview", "Decision"];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700&family=Sora:wght@400;500;600&display=swap');
.fxb { font-family: Sora, system-ui, sans-serif; }
.fxb-display { font-family: Unbounded, Sora, system-ui, sans-serif; }
.fxb-flow { stroke-dasharray: 6 10; animation: fxb-flow 1.2s linear infinite; }
.fxb-beam { animation: fxb-beam 3.5s linear infinite; }
@keyframes fxb-flow { to { stroke-dashoffset: -32; } }
@keyframes fxb-beam { from { left: 0; } to { left: 85%; } }
@media (prefers-reduced-motion: reduce) {
  .fxb * { animation: none !important; transition: none !important; }
}
`;

const panel =
  "relative flex flex-col rounded-3xl border border-[#642409] bg-gradient-to-b from-[#1f0b07] to-black p-6 transition duration-300 hover:-translate-y-2 hover:border-[#ff8a5c] hover:shadow-[0_20px_60px_rgba(150,22,20,.45)]";

const chip = (on: boolean) =>
  `rounded-full border px-3 py-1.5 text-xs cursor-pointer transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
    on ? "border-[#ff8a5c] bg-[#C2361C] text-white" : "border-[#642409] text-stone-400 hover:text-white"
  }`;

const Title = ({ name, text }: { name: string; text: string }) => (
  <div className="mt-6">
    <h3 className="fxb-display text-base font-medium text-white">{name}</h3>
    <p className="mt-3 text-sm leading-relaxed text-stone-400">{text}</p>
  </div>
);

const Body = () => {
  const [skill, setSkill] = useState("React");
  const [stage, setStage] = useState(1);

  return (
    <section className="fxb w-full overflow-hidden bg-black px-6 py-24">
      <style>{css}</style>

      <div className="mx-auto max-w-7xl">
        <h2 className="fxb-display max-w-3xl text-3xl font-bold leading-tight text-white md:text-5xl">
          A better way to discover opportunities
        </h2>
        <p className="mt-6 max-w-2xl text-stone-400">
          Fluxa eliminates noise by bringing relevant job opportunities and hiring
          signals into one intelligent, developer-focused system.
        </p>

        {/* Pipeline beam linking the three steps */}
        <div aria-hidden className="relative mt-14 hidden h-px bg-[#642409] md:block">
          <span className="fxb-beam absolute -top-px h-[3px] w-[15%] rounded-full bg-gradient-to-r from-transparent to-[#ff8a5c]" />
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* 1: many sources, one feed */}
          <article className={panel}>
            <svg viewBox="0 0 240 150" className="h-40 w-full" aria-hidden>
              {[20, 57, 93, 130].map((y) => (
                <g key={y}>
                  <path
                    d={`M20 ${y} C100 ${y} 110 75 195 75`}
                    fill="none"
                    stroke="#ff6a3d"
                    strokeWidth="1.5"
                    className="fxb-flow"
                  />
                  <circle cx="20" cy={y} r="6" fill="#642409" />
                </g>
              ))}
              <circle cx="200" cy="75" r="22" fill="#6B0B0C" stroke="#ff8a5c" />
              <circle cx="200" cy="75" r="7" fill="#ffd2bd" />
            </svg>
            <Title name="1. Aggregated Signals" text="Pulls job opportunities from multiple sources into one unified feed." />
          </article>

          {/* 2: pick a skill, matches light up */}
          <article className={panel}>
            <div className="h-40">
              <div className="flex gap-2">
                {JOBS.map((j) => (
                  <button key={j.skill} type="button" aria-pressed={skill === j.skill} onClick={() => setSkill(j.skill)} className={chip(skill === j.skill)}>
                    {j.skill}
                  </button>
                ))}
              </div>
              <ul className="mt-4 space-y-2">
                {JOBS.map((j) => (
                  <li
                    key={j.role}
                    className={`rounded-lg border px-3 py-1.5 text-sm transition-all duration-500 ${
                      skill === j.skill
                        ? "translate-x-2 border-[#ff8a5c] text-white"
                        : "border-transparent text-stone-600 blur-[1px]"
                    }`}
                  >
                    {j.role}
                  </li>
                ))}
              </ul>
            </div>
            <Title name="2. Intelligent Filtering" text="Surfaces only relevant opportunities based on your skills and interests." />
          </article>

          {/* 3: click through the stages */}
          <article className={panel}>
            <div className="flex h-40 flex-col justify-center">
              <p className="text-sm text-white">Frontend Developer (sample)</p>
              <div className="mt-5 h-2 rounded-full bg-[#2D120D]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#6B0B0C] to-[#ff8a5c] shadow-[0_0_16px_#ff6a3d] transition-all duration-700"
                  style={{ width: `${((stage + 1) / STAGES.length) * 100}%` }}
                />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {STAGES.map((s, i) => (
                  <button key={s} type="button" aria-pressed={stage === i} onClick={() => setStage(i)} className={chip(stage === i)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <Title name="3. Application Tracking" text="Stay organized and track every opportunity from discovery to decision." />
          </article>
        </div>
      </div>
    </section>
  );
};

export default Body;