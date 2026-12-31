import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { X, Bookmark, Settings, ArrowUpRight, BriefcaseBusiness, Check } from "lucide-react";

import Logout from "../ui/Logout";
import Modal from "../ui/Modal";
import { useFluxaPro, useMe } from "../../network/me/queries";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { name: "Saved", path: "/saved", icon: Bookmark },
  { name: "Applications", path: "/applications", icon: BriefcaseBusiness },
  { name: "Settings", path: "/settings", icon: Settings },
];

const skills = ["React", "TypeScript", "AI"];

const benefits = [
  "Premium opportunity feeds",
  "Smart recommendations",
  "Advanced filters",
  "More powerful job discovery",
];

const MobileDrawer = ({ isOpen, onClose }: MobileDrawerProps) => {
  const location = useLocation();
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  const { data: me } = useMe();
  const { mutateAsync: initializePayment, isPending } = useFluxaPro();

  const isPro =
    me?.subscription?.plan === "pro" && me?.subscription?.status === "active";

  // Close drawer when navigating
  useEffect(() => {
    onClose();
  }, [location.pathname]);

  // While open: lock background scrolling and let Escape close the drawer
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isUpgradeModalOpen) onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, isUpgradeModalOpen, onClose]);

  const handleUpgrade = async () => {
    setPaymentError("");
    try {
      const response = await initializePayment();
      const authorizationUrl = response?.data?.authorizationUrl;

      if (!authorizationUrl) {
        throw new Error("Payment authorization URL was not returned");
      }

      window.location.href = authorizationUrl;
    } catch (error) {
      console.error("Payment initialization failed:", error);
      setPaymentError("We couldn't start the payment. Please try again.");
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden
        onClick={onClose}
        className={`fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer */}
      <div
        role="dialog"
        aria-label="Menu"
        className={`hide-scrollbar fixed left-0 top-0 z-[100] h-dvh w-[80%] max-w-[360px] overflow-y-auto overscroll-y-contain rounded-r-3xl border-r border-[#642409] bg-gradient-to-b from-[#1a0806] to-black shadow-[20px_0_60px_rgba(150,22,20,.35)] transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none ${
          isOpen ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <div className="flex min-h-full flex-col p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-full p-[2px]">
                <span aria-hidden className="absolute inset-0 bg-[conic-gradient(transparent_60%,#ff8a5c)] motion-safe:animate-[spin_3s_linear_infinite]" />
                <span className="relative grid h-full w-full place-items-center rounded-full bg-black">
                  <img src="/Group.svg" alt="" className="h-6 w-6" />
                </span>
              </span>
              <div>
                <h2 className="text-xl font-bold text-[#FFF8CA]" style={{ fontFamily: "Unbounded, system-ui, sans-serif" }}>
                  Fluxa
                </h2>
                <p className="text-sm text-[#FFF8CA]/60">Opportunity Intelligence</p>
              </div>
            </div>
            <button type="button" onClick={onClose} aria-label="Close menu" className="rounded-full border border-[#642409] p-2 text-[#FFF8CA] active:scale-90">
              <X size={18} />
            </button>
          </div>

          {/* Navigation: links slide in one after another */}
          <nav className="mt-9 flex shrink-0 flex-col gap-2">
            {navItems.map(({ name, path, icon: Icon }, i) => (
              <div
                key={name}
                className={`transition-all duration-500 motion-reduce:transition-none ${isOpen ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`}
                style={{ transitionDelay: isOpen ? `${120 + i * 70}ms` : "0ms" }}
              >
                <NavLink
                  to={path}
                  end
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-full px-4 py-3 transition ${
                      isActive
                        ? "bg-gradient-to-r from-[#6B0B0C] to-[#C2361C] text-[#FFF8CA] shadow-[0_0_28px_rgba(194,54,28,.5)]"
                        : "text-[#FFF8CA]/70 hover:bg-[#642409]/50 hover:text-[#FFF8CA]"
                    }`
                  }
                >
                  <Icon size={18} />
                  <span>{name}</span>
                </NavLink>
              </div>
            ))}
          </nav>

          {/* Trending skills */}
          <div className="mt-8 shrink-0 border-t border-[#642409] pt-6">
            <h3 className="text-sm font-medium text-[#FFF8CA]/60">Trending Skills</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="rounded-full border border-[#642409] bg-black px-3 py-1 text-sm text-[#FFF8CA]">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Pro card */}
          <div className="mt-auto shrink-0 rounded-3xl border border-[#642409] bg-gradient-to-br from-[#3A1A14] to-[#1a0806] p-4">
            {isPro ? (
              <>
                <div className="flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[#FFF8CA]">
                    <Check size={15} className="text-[#2D120D]" />
                  </span>
                  <h3 className="font-semibold text-[#FFF8CA]">Fluxa Pro</h3>
                </div>
                <p className="mt-3 text-sm text-[#FFF8CA]/70">
                  You're currently enjoying all Fluxa Pro features.
                </p>
              </>
            ) : (
              <>
                <h3 className="font-semibold text-[#FFF8CA]">Upgrade to Fluxa Pro</h3>
                <p className="mt-2 text-sm text-[#FFF8CA]/70">
                  Unlock premium opportunity feeds and advanced filters.
                </p>
                <button
                  type="button"
                  onClick={() => setIsUpgradeModalOpen(true)}
                  className="mt-4 flex w-full touch-manipulation items-center justify-center gap-2 rounded-full bg-[#FFF8CA] px-4 py-3 font-semibold text-[#2D120D] shadow-[0_0_24px_rgba(255,248,202,.3)] active:scale-[0.98]"
                >
                  Upgrade
                  <ArrowUpRight size={16} />
                </button>
              </>
            )}
          </div>

          <div className="mt-6 shrink-0">
            <Logout />
          </div>
        </div>
      </div>

      {/* Upgrade modal */}
      <Modal
        isOpen={isUpgradeModalOpen}
        onConfirm={handleUpgrade}
        onClose={() => {
          setPaymentError("");
          setIsUpgradeModalOpen(false);
        }}
        title="Upgrade to Fluxa Pro"
        description="Unlock more powerful tools to help you discover the right opportunities."
        confirmText={isPending ? "Initializing..." : "Continue to payment"}
        cancelText="Maybe later"
        isLoading={isPending}
      >
        <div className="space-y-5">
          <div>
            <p className="mb-3 text-sm font-medium text-[#FFF8CA]">With Fluxa Pro, you get:</p>
            <ul className="space-y-3 text-sm text-[#FFF8CA]/80">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <Check size={15} className="text-[#ff8a5c]" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#FFF8CA]/10 pt-4">
            <p className="text-sm text-[#FFF8CA]/60">Fluxa Pro</p>
            <p className="mt-1 text-2xl font-semibold text-[#FFF8CA]">₦500</p>
          </div>

          {paymentError && (
            <p role="alert" className="text-sm text-red-400">
              {paymentError}
            </p>
          )}
        </div>
      </Modal>
    </>
  );
};

export default MobileDrawer;