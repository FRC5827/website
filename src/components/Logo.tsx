import { Link } from "react-router-dom";
import { team } from "../data/site";

type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
};

/** Typographic roundel + wordmark. Swap the roundel for the team logo when it lands. */
export function Logo({ tone = "dark", className = "" }: LogoProps) {
  const light = tone === "light";

  return (
    <Link
      to="/"
      aria-label="Code Purple — home"
      className={`group flex items-center gap-2.5 sm:gap-3 ${light ? "text-white" : "text-ink"} ${className}`}
    >
      <span
        className={`relative grid size-10 shrink-0 place-items-center rounded-full border transition-colors sm:size-11 ${
          light ? "border-white/25 bg-white/5 group-hover:border-lilac" : "border-ink/15 bg-white group-hover:border-purple"
        }`}
      >
        <span className="font-display text-[0.62rem] font-semibold tracking-tight sm:text-[0.7rem]">5827</span>
        <span
          className={`absolute inset-[3px] rounded-full border ${light ? "border-white/15" : "border-purple/25"}`}
        />
      </span>
      <span className="leading-none">
        <span className="block font-display text-[0.78rem] font-semibold tracking-[0.06em] uppercase sm:text-[0.82rem]">
          {team.name}
        </span>
        <span
          className={`mt-1 block font-display text-[0.5rem] tracking-[0.22em] uppercase ${
            light ? "text-white/65" : "text-ink/60"
          }`}
        >
          FRC · Est. 2016
        </span>
      </span>
    </Link>
  );
}
