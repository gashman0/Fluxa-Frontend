import React from "react";

const COLUMNS = {
  Product: ["Jobs", "Bookmarks", "Applications", "Features"],
  Resources: ["GitHub", "Support", "Docs"],
  Legal: ["Privacy Policy", "Terms of Service"],
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700&family=Sora:wght@400;500;600&display=swap');
.fxf { font-family: Sora, system-ui, sans-serif; }
.fxf-display { font-family: Unbounded, Sora, system-ui, sans-serif; }
.fxf-horizon { animation: fxf-horizon 5s ease-in-out infinite alternate; }
.fxf-glow {
  -webkit-mask-image: radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), #000, transparent);
  mask-image: radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), #000, transparent);
}
@keyframes fxf-horizon { from { transform: translateX(-60%); } to { transform: translateX(160%); } }
@media (prefers-reduced-motion: reduce) {
  .fxf * { animation: none !important; transition: none !important; }
}
`;

const Footer = () => {
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <footer className="fxf relative w-full overflow-hidden bg-black px-6 pt-16 pb-8">
      <style>{css}</style>

      {/* Moving horizon line */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-[#642409]">
        <span className="fxf-horizon block h-px w-1/2 bg-gradient-to-r from-transparent via-[#ff8a5c] to-transparent" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 md:grid-cols-5">
        <div className="col-span-2">
          <div className="mb-4 flex items-center gap-3">
            <img src="/Group.svg" alt="" className="h-8 w-8" />
            <span className="fxf-display text-lg font-bold text-white">Fluxa</span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-stone-400">
            Fluxa aggregates job opportunities and hiring signals into one clean,
            personalized feed for developers.
          </p>
        </div>

        {Object.entries(COLUMNS).map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h3 className="fxf-display mb-4 text-sm font-medium text-white">{title}</h3>
            <ul className="space-y-3 text-sm">
              {links.map((label) => (
                <li key={label}>
                  <a href="#" className="group inline-flex items-center text-stone-400 transition hover:text-white focus-visible:text-white">
                    <span
                      aria-hidden
                      className="mr-0 h-1.5 w-0 rounded-full bg-[#ff8a5c] shadow-[0_0_10px_#ff6a3d] transition-all duration-300 group-hover:mr-2 group-hover:w-1.5 group-focus-visible:mr-2 group-focus-visible:w-1.5"
                    />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Giant wordmark: outline, with an ember fill that follows the cursor */}
      <div aria-hidden onPointerMove={onMove} className="fxf-display relative mt-14 select-none text-center text-[18vw] font-bold leading-none">
        <span className="text-transparent" style={{ WebkitTextStroke: "1px #642409" }}>Fluxa</span>
        <span className="fxf-glow absolute inset-0 bg-gradient-to-r from-[#C2361C] to-[#ff8a5c] bg-clip-text text-transparent">
          Fluxa
        </span>
      </div>

      <p className="mt-8 border-t border-[#642409] pt-6 text-center text-sm text-stone-500">
        © {new Date().getFullYear()} Fluxa. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;