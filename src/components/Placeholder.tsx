import { ImageIcon } from "./Icons";

type PlaceholderProps = {
  label: string;
  note?: string;
  ratio?: string;
  tone?: "light" | "dark";
  compact?: boolean;
  className?: string;
};

/**
 * A styled slot standing in for artwork the team has not supplied yet.
 * Swap the whole component for an <img /> once the real asset exists.
 */
export function Placeholder({
  label,
  note,
  ratio,
  tone = "light",
  compact = false,
  className = "",
}: PlaceholderProps) {
  return (
    <div
      className={`ph ${tone === "dark" ? "ph--dark" : ""} ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
      role="img"
      aria-label={`${label} — image placeholder`}
    >
      {compact ? (
        <span className="flex items-center justify-center">
          <ImageIcon className="size-4 opacity-70" />
        </span>
      ) : (
        <>
          <span className="ph-corner">Img</span>
          <span className="ph-body flex flex-col items-center px-5 py-8">
            <ImageIcon className="ph-icon size-6 opacity-60" />
            <span className="ph-tag mt-3 font-display text-[0.58rem] tracking-[0.22em] uppercase opacity-90">
              Placeholder
            </span>
            <span className="ph-label mt-2 max-w-[24ch] font-display text-[0.8rem] leading-tight tracking-[0.06em] uppercase">
              {label}
            </span>
            {note ? (
              <span className="ph-note mt-2 max-w-[30ch] text-xs leading-snug opacity-85">{note}</span>
            ) : null}
          </span>
        </>
      )}
    </div>
  );
}
