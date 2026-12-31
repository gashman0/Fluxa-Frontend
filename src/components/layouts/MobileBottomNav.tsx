import { Home, Compass, MessageCircle, User } from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Home", path: "/home", icon: Home },
  { label: "Discover", path: "/discover", icon: Compass },
  { label: "Messages", path: "/messages", icon: MessageCircle },
  { label: "Profile", path: "/profile", icon: User },
];

const MobileBottomNav = () => (
  <nav
    aria-label="Main"
    className="fixed bottom-0 left-0 right-0 z-30 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
  >
    <div className="mx-auto flex max-w-md items-center justify-around rounded-full border border-[#642409] bg-[#1a0806]/85 p-1.5 shadow-[0_8px_40px_rgba(150,22,20,.55)] backdrop-blur-xl">
      {navItems.map(({ label, path, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          className={({ isActive }) =>
            `flex min-w-[4.5rem] flex-col items-center gap-1 rounded-full px-3 py-2 transition-all duration-300 active:scale-90 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff8a5c] ${
              isActive
                ? "bg-gradient-to-b from-[#C2361C] to-[#6B0B0C] text-[#FFF8CA] shadow-[0_0_22px_rgba(255,106,61,.6)]"
                : "text-[#FFF8CA]/50 hover:text-[#FFF8CA]"
            }`
          }
        >
          <Icon aria-hidden size={20} />
          <span className="text-[11px] font-medium">{label}</span>
        </NavLink>
      ))}
    </div>
  </nav>
);

export default MobileBottomNav;