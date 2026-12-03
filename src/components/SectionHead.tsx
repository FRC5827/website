import type { ReactNode } from "react";

type SectionHeadProps = {
  eyebrow: string;
  title: ReactNode;
  index?: string;
  lede?: ReactNode;
  tone?: "light" | "dark";
  action?: ReactNode;
  className?: string;
};

export function SectionHead({
  eyebrow,
  title,
  index,
  lede,
  tone = "light",
  action,
  className = "",
}: SectionHeadProps) {
  const dark = tone === "dark";

  return (
    <div
      className={`flex flex-col gap-6 ${
        action ? "sm:flex-row sm:items-end sm:justify-between" : ""
      } ${className}`}
    >
      <div className="max-w-2xl">
        <div className="flex items-center gap-3">
          {index ? (
            <span
              className={`font-display text-[0.68rem] tracking-[0.18em] ${
                dark ? "text-lilac/70" : "text-purple"
              }`}
            >
              {index}
            </span>
          ) : null}
          <span
            aria-hidden="true"
            className={`h-px w-8 ${dark ? "bg-lilac/30" : "bg-purple/30"}`}
          />
          <p className={`eyebrow ${dark ? "text-lilac" : "text-purple"}`}>{eyebrow}</p>
        </div>
        <h2
          className={`display mt-5 text-[clamp(2rem,4.6vw,3.5rem)] ${
            dark ? "text-paper" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {lede ? (
          <p
            className={`mt-5 max-w-xl text-[1.02rem] leading-relaxed ${
              dark ? "text-paper/60" : "text-muted"
            }`}
          >
            {lede}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
