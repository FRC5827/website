import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Wave } from "./Wave";
import { ArrowRight, ArrowUpRight } from "./Icons";

type CtaLink = { label: string; to: string };

type CtaBandProps = {
  eyebrow?: string;
  title: ReactNode;
  lede?: string;
  primary?: CtaLink;
  secondary?: CtaLink;
  align?: "between" | "center";
};

export function CtaBand({
  eyebrow = "Get involved",
  title,
  lede,
  primary = { label: "Get in touch", to: "/contact" },
  secondary = { label: "Sponsor us", to: "/sponsors" },
  align = "between",
}: CtaBandProps) {
  const centered = align === "center";

  return (
    <section className="relative overflow-hidden bg-purple text-white">
      <div aria-hidden="true" className="dotgrid absolute inset-0 opacity-25" />
      <div
        className={
          centered
            ? "shell relative py-20 text-center sm:py-24"
            : "shell relative flex flex-col items-start justify-between gap-8 py-16 sm:py-20 lg:flex-row lg:items-center"
        }
      >
        <div className={centered ? "mx-auto max-w-3xl" : "max-w-2xl"}>
          <p className="eyebrow text-lilac-soft">{eyebrow}</p>
          <h2
            className={
              centered
                ? "display mx-auto mt-4 text-[clamp(2.2rem,6vw,4.25rem)]"
                : "display mt-4 text-[clamp(2rem,4.6vw,3.4rem)]"
            }
          >
            {title}
          </h2>
          {lede ? (
            <p
              className={
                centered
                  ? "mx-auto mt-5 max-w-xl text-[0.98rem] leading-relaxed text-white/85"
                  : "mt-4 max-w-xl text-[0.98rem] leading-relaxed text-white/85"
              }
            >
              {lede}
            </p>
          ) : null}
        </div>
        <div className={centered ? "mt-9 flex flex-wrap justify-center gap-3" : "flex flex-wrap gap-3"}>
          <Link to={primary.to} className="btn btn-light">
            {primary.label} <ArrowRight />
          </Link>
          {secondary ? (
            <Link to={secondary.to} className="btn btn-ghost-light">
              {secondary.label} <ArrowUpRight />
            </Link>
          ) : null}
        </div>
      </div>
      <Wave className="relative block h-9 w-full text-ink sm:h-12" />
    </section>
  );
}
