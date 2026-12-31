import { Menu, Bell } from "lucide-react";

interface MobileHeaderProps {
  onMenuClick: () => void;
  onNotificationsClick?: () => void;
}

const iconButton =
  "grid h-11 w-11 place-items-center rounded-full border border-[#642409] bg-black text-[#FFF8CA] transition active:scale-90 active:border-[#ff8a5c] active:shadow-[0_0_20px_rgba(255,106,61,.6)] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff8a5c]";

const MobileHeader = ({ onMenuClick, onNotificationsClick }: MobileHeaderProps) => (
  <header className="sticky top-0 z-40 flex items-center justify-between bg-[#1a0806]/85 px-4 py-3 pt-[calc(0.75rem+env(safe-area-inset-top))] backdrop-blur-xl">
    <button type="button" aria-label="Open menu" onClick={onMenuClick} className={iconButton}>
      <Menu aria-hidden size={20} />
    </button>

    {/* Logo inside a radar ring */}
    <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-full p-[2px]">
      <span
        aria-hidden
        className="absolute inset-0 bg-[conic-gradient(transparent_60%,#ff8a5c)] motion-safe:animate-[spin_3s_linear_infinite]"
      />
      <span className="relative grid h-full w-full place-items-center rounded-full bg-black">
        <img src="/Group.svg" alt="Fluxa" className="h-6 w-6" />
      </span>
    </span>

    <button type="button" aria-label="Notifications" onClick={onNotificationsClick} className={iconButton}>
      <Bell aria-hidden size={19} />
    </button>

    {/* Ember edge */}
    <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#ff8a5c] to-transparent" />
  </header>
);

export default MobileHeader;