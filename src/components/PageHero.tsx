import type { ReactNode } from "react";
import { Wave } from "./Wave";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  action?: ReactNode;
  aside?: ReactNode;
};

/** Shared dark hero for interior pages. */
export function PageHero({ eyebrow, title, lede, action, aside }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div aria-hidden="true" className="dotgrid absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="absolute -top-32 right-[-12%] size-[34rem] rounded-full bg-purple/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 left-[-10%] size-[26rem] rounded-full bg-purple-deep/25 blur-[120px]"
      />
      <div className="shell relative pt-32 sm:pt-40">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div className="rise">
            <p className="eyebrow flex items-center gap-3 text-lilac">
              <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-lilac" />
              {eyebrow}
            </p>
            <h1 className="display mt-5 text-[clamp(2.6rem,7.5vw,5.75rem)]">{title}</h1>
            {lede ? (
              <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-paper/65 sm:text-lg">
                {lede}
              </p>
            ) : null}
            {action ? <div className="mt-8 flex flex-wrap items-center gap-3">{action}</div> : null}
          </div>
          {aside ? <div className="rise-late">{aside}</div> : null}
        </div>
      </div>
      <Wave className="relative mt-12 block h-10 w-full text-paper sm:mt-16 sm:h-16" />
    </section>
  );
}
