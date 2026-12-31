import { Search, X } from "lucide-react";

interface FeedHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  totalJobs?: number;
}

const filters = ["Remote", "Full-Time", "Engineering"];

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

const FeedHeader = ({ search, onSearchChange, totalJobs }: FeedHeaderProps) => (
  <div className="space-y-5">
    {/* Greeting */}
    <div className="hidden lg:block">
      <h1
        className="text-3xl font-bold text-[#FFF8CA]"
        style={{ fontFamily: "Unbounded, system-ui, sans-serif" }}
      >
        {getGreeting()}
      </h1>
      {totalJobs !== undefined && (
        <p className="mt-2 flex items-center gap-2 text-[#FFF8CA]/60">
          <span aria-hidden className="relative flex h-2 w-2">
            <span className="absolute h-full w-full rounded-full bg-[#ff8a5c] opacity-75 motion-safe:animate-ping" />
            <span className="relative h-2 w-2 rounded-full bg-[#ff8a5c]" />
          </span>
          {totalJobs} {totalJobs === 1 ? "opportunity" : "opportunities"} in your feed
        </p>
      )}
    </div>

    {/* Search with a gradient edge that lights up on focus */}
    <div className="rounded-full bg-[#642409] p-px transition duration-300 focus-within:bg-gradient-to-r focus-within:from-[#C2361C] focus-within:via-[#ff8a5c] focus-within:to-[#C2361C] focus-within:shadow-[0_0_30px_rgba(255,106,61,.35)]">
      <div className="relative rounded-full bg-[#140604]">
        <Search aria-hidden size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-[#ff8a5c]" />
        <input
          type="text"
          aria-label="Search opportunities"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search opportunities, companies, skills..."
          className="w-full rounded-full bg-transparent py-4 pl-13 pr-12 text-[#FFF8CA] outline-none placeholder:text-[#FFF8CA]/40"
          style={{ paddingLeft: "3.25rem" }}
        />
        {search && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => onSearchChange("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-[#FFF8CA]/50 hover:text-[#FFF8CA]"
          >
            <X size={18} />
          </button>
        )}
      </div>
    </div>

    {/* Quick searches: click to apply, click again to clear */}
    <div className="flex flex-wrap gap-3">
      {filters.map((filter) => {
        const on = search === filter;
        return (
          <button
            key={filter}
            type="button"
            aria-pressed={on}
            onClick={() => onSearchChange(on ? "" : filter)}
            className={`cursor-pointer rounded-full border px-5 py-2 text-sm transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff8a5c] ${
              on
                ? "border-[#ff8a5c] bg-gradient-to-r from-[#6B0B0C] to-[#C2361C] text-white shadow-[0_0_20px_rgba(255,106,61,.45)]"
                : "border-[#642409] bg-[#1a0806] text-[#FFF8CA] hover:border-[#ff8a5c]"
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  </div>
);

export default FeedHeader;