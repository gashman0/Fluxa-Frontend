import React from "react";
import { useNavigate } from "react-router-dom";
import Spinner from "../ui/Spinner";

interface NavbarProps {
  isCheckingSession: boolean;
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700&family=Sora:wght@400;500;600&display=swap');
.fxn { font-family: Sora, system-ui, sans-serif; --mx: 50%; animation: fxn-drop .7s cubic-bezier(.2,.8,.2,1) both; }
.fxn-word { font-family: Unbounded, Sora, system-ui, sans-serif; }
.fxn-sweep {
  background: conic-gradient(transparent 55%, #ff8a5c);
  animation: fxn-spin 3s linear infinite;
}
.fxn-scan { animation: fxn-scan 1.4s ease-in-out infinite; }
@keyframes fxn-drop { from { opacity: 0; transform: translateY(-16px); } }
@keyframes fxn-spin { to { transform: rotate(360deg); } }
@keyframes fxn-scan { from { transform: translateX(-100%); } to { transform: translateX(300%); } }
@media (prefers-reduced-motion: reduce) {
  .fxn, .fxn * { animation: none !important; transition: none !important; }
}
`;

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff8a5c]";

const Navbar = ({ isCheckingSession }: NavbarProps) => {
  const navigate = useNavigate();

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const x = e.clientX - e.currentTarget.getBoundingClientRect().left;
    e.currentTarget.style.setProperty("--mx", `${x}px`);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-black px-3 py-3 sm:px-6">
      <style>{css}</style>

      <nav
        onPointerMove={onMove}
        className="fxn group relative mx-auto flex max-w-7xl items-center justify-between overflow-hidden rounded-full border border-[#642409] bg-[#1a0806] py-2 pl-3 pr-2 shadow-[0_8px_40px_rgba(150,22,20,.35)]"
      >
        {/* Cursor spotlight */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: "radial-gradient(220px circle at var(--mx) 50%, rgba(255,106,61,.25), transparent 70%)" }}
        />

        {/* Logo inside a radar ring */}
        <button
          type="button"
          onClick={() => navigate("/")}
          className={`relative flex items-center gap-3 rounded-full pr-3 cursor-pointer ${focus}`}
        >
          <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full p-[2px]">
            <span aria-hidden className="fxn-sweep absolute inset-0" />
            <span className="relative grid h-full w-full place-items-center rounded-full bg-black">
              <img src="/Group.svg" alt="" className="h-6 w-6" />
            </span>
          </span>
          <span className="fxn-word text-base font-bold text-white">Fluxa</span>
        </button>

        <div className="relative flex items-center gap-2 sm:gap-4">
          {isCheckingSession && (
            <div role="status" className="flex items-center gap-2 text-xs text-stone-400">
              <Spinner />
              <span className="sr-only sm:not-sr-only">Checking session...</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => navigate("/login")}
            className={`rounded-full px-3 py-2 text-sm text-stone-300 transition hover:text-white hover:bg-[#ff6a3d]/10 cursor-pointer ${focus}`}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => navigate("/signup")}
            className={`whitespace-nowrap rounded-full bg-gradient-to-r from-[#6B0B0C] to-[#C2361C] px-4 py-2.5 text-sm font-semibold text-white transition hover:shadow-[0_0_28px_rgba(255,106,61,.7)] cursor-pointer ${focus}`}
          >
            Get Started
          </button>
        </div>

        {/* Scanning beam while the session is being checked */}
        {isCheckingSession && (
          <span
            aria-hidden
            className="fxn-scan absolute bottom-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-[#ff8a5c] to-transparent"
          />
        )}
      </nav>
    </header>
  );
};

export default Navbar;