
import { useNavigate } from "react-router-dom";
import Spinner from "../ui/Spinner";

interface NavbarProps {
  isCheckingSession: boolean;
}

const Navbar = ({ isCheckingSession }: NavbarProps) => {
  const navigate = useNavigate();

  return (
    <nav className="w-full bg-black border-b border-[#642409] px-6 py-4 flex items-center justify-between">
      {/* Left: Logo */}
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <img src="/Group.svg" alt="Fluxa" className="w-8 h-8" />
        <span className="text-white font-semibold text-lg">Fluxa</span>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        {isCheckingSession && (
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Spinner />
            <span className="hidden sm:inline">
              Checking session...
            </span>
          </div>
        )}

        <button
          className="text-gray-300 hover:text-white transition hidden md:block cursor-pointer"
          onClick={() => navigate("/login")}
        >
          Login
        </button>

        <button
          className="bg-[#6B0B0C] hover:bg-[#4A0708] text-white px-4 py-2 rounded-md text-sm cursor-pointer"
          onClick={() => navigate("/signup")}
        >
          Get Started
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
