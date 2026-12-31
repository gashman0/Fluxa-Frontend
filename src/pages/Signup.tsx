import React, { useState, useEffect, useRef } from "react";
import { useSignup, useGoogleAuth } from "../network/auth/queries";
import { useNavigate } from "react-router-dom";
import Spinner from "../components/ui/Spinner";
import { Eye, EyeOff } from "lucide-react";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700&family=Sora:wght@400;500;600&display=swap');
.fxu { font-family: Sora, system-ui, sans-serif; }
.fxu-display { font-family: Unbounded, Sora, system-ui, sans-serif; }
.fxu-sweep {
  background: conic-gradient(transparent 70%, rgba(255,106,61,.5));
  animation: fxu-spin 5s linear infinite;
}
.fxu-border {
  background: conic-gradient(transparent 65%, #ff8a5c, transparent);
  animation: fxu-spin 6s linear infinite;
}
.fxu-in { animation: fxu-in .7s cubic-bezier(.2,.8,.2,1) both; }
@keyframes fxu-spin { to { transform: rotate(360deg); } }
@keyframes fxu-in { from { opacity: 0; transform: translateY(20px); } }
@media (prefers-reduced-motion: reduce) {
  .fxu * { animation: none !important; transition: none !important; }
}
`;

const field =
  "mt-2 w-full rounded-xl border border-[#642409] bg-black px-4 py-3 text-white placeholder-stone-600 transition focus:outline-none focus:border-[#ff8a5c] focus:shadow-[0_0_20px_rgba(255,106,61,.35)]";

const link = "text-stone-300 hover:text-[#ff8a5c] focus-visible:underline cursor-pointer";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const { mutate, isPending, isError, error } = useSignup();
  const { mutate: googleMutate, isPending: googlePending } = useGoogleAuth();
  const googleButtonRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutate(formData);
  };

  const isFormValid = Boolean(
    formData.name.trim() && formData.email.trim() && formData.password.trim(),
  );

  useEffect(() => {
    if (!window.google || !googleButtonRef.current) return;

    window.google.accounts.id.initialize({
      client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
      callback: (response) => {
        googleMutate(response.credential);
      },
    });

    const width = Math.min(googleButtonRef.current.clientWidth, 400);

    window.google.accounts.id.renderButton(googleButtonRef.current, {
      theme: "filled_black",
      size: "large",
      width,
      text: "continue_with",
    });
  }, [googleMutate]);

  return (
    <section className="fxu grid min-h-screen w-full overflow-hidden bg-black md:grid-cols-2">
      <style>{css}</style>

      {/* Left: radar around the logo */}
      <div className="hidden flex-col items-center justify-center px-10 text-center md:flex">
        <div className="relative grid aspect-square w-full max-w-sm place-items-center rounded-full border border-[#642409] shadow-[0_0_100px_rgba(150,22,20,.4),inset_0_0_70px_rgba(150,22,20,.3)]">
          <span aria-hidden className="fxu-sweep absolute inset-0 rounded-full" />
          <span aria-hidden className="absolute inset-[16%] rounded-full border border-[#642409]" />
          <span aria-hidden className="absolute inset-[32%] rounded-full border border-[#642409] bg-black" />
          <img src="/Group.svg" alt="Fluxa" className="relative h-24 w-24" />
        </div>
        <h2 className="fxu-display mt-10 text-3xl font-bold leading-tight text-white lg:text-4xl">
          Discover better opportunities.
        </h2>
        <p className="mt-4 max-w-sm text-stone-400">
          Join Fluxa and get a personalized feed of real job opportunities
          tailored to your skills.
        </p>
      </div>

      {/* Right: form card with an orbiting edge light */}
      <div className="flex items-center justify-center px-6 py-12">
        <div className="fxu-in relative w-full max-w-md overflow-hidden rounded-3xl bg-[#642409] p-px shadow-[0_30px_80px_rgba(150,22,20,.35)]">
          <span aria-hidden className="fxu-border absolute -inset-1/2" />

          <div className="relative rounded-[calc(1.5rem-1px)] bg-[#140604] p-8">
            <h1 className="fxu-display text-center text-xl font-medium text-white">
              Create your account
            </h1>

            <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
              <label className="block text-sm text-stone-300">
                Full name
                <input type="text" name="name" autoComplete="name" value={formData.name} onChange={handleChange} placeholder="Your name" className={field} />
              </label>

              <label className="block text-sm text-stone-300">
                Email
                <input type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" className={field} />
              </label>

              <div>
                <label htmlFor="password" className="block text-sm text-stone-300">Password</label>
                <div className="relative">
                  <input id="password" type={showPassword ? "text" : "password"} name="password" autoComplete="new-password" value={formData.password} onChange={handleChange} placeholder="Create a password" className={`${field} pr-12`} />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-stone-500 hover:text-white focus-visible:text-white"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {isError && (
                <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-center text-sm text-red-400">
                  {error.response?.data?.message || "Something went wrong. Please try again."}
                </div>
              )}

              <button
                type="submit"
                disabled={!isFormValid || isPending}
                className="flex w-full cursor-pointer justify-center rounded-full bg-gradient-to-r from-[#6B0B0C] to-[#C2361C] py-3.5 font-semibold text-white transition hover:shadow-[0_0_35px_rgba(255,106,61,.65)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:shadow-none"
              >
                {isPending ? <Spinner size={18} /> : "Sign Up"}
              </button>
            </form>

            <div className="my-6 flex items-center gap-3 text-sm text-stone-500">
              <div className="h-px flex-1 bg-[#642409]" />
              OR
              <div className="h-px flex-1 bg-[#642409]" />
            </div>

            <div
              ref={googleButtonRef}
              aria-busy={googlePending}
              className={`flex w-full justify-center overflow-hidden ${googlePending ? "pointer-events-none opacity-50" : ""}`}
            />

            <p className="mt-6 text-center text-sm text-stone-400">
              Already have an account?{" "}
              <button type="button" className={link} onClick={() => navigate("/login")}>
                Login
              </button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Signup;