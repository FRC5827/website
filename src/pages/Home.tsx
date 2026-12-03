import { Link } from "react-router-dom";
import { CtaBand } from "../components/CtaBand";
import { Placeholder } from "../components/Placeholder";
import { Reveal } from "../components/Reveal";
import { SectionHead } from "../components/SectionHead";
import { Wave } from "../components/Wave";
import { ArrowRight, ArrowUpRight, Star } from "../components/Icons";
import { gallery, season, stats, subteams, team, ticker, whoWeAre } from "../data/site";
import { usePageTitle } from "../lib/usePageTitle";

export function Home() {
  usePageTitle("Code Purple — FRC Team 5827");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden="true" className="dotgrid absolute inset-0 opacity-60" />
        <div
          aria-hidden="true"
          className="absolute -top-40 right-[-15%] size-[46rem] rounded-full bg-purple/25 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-10 left-[-15%] size-[30rem] rounded-full bg-purple-deep/30 blur-[120px]"
        />

        <div className="shell relative pt-32 pb-12 sm:pt-40 lg:pt-44">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="rise">
              <p className="eyebrow flex flex-wrap items-center gap-3 text-lilac">
                <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-lilac" />
                FRC Team {team.number} · {team.city}, WA
              </p>

              <h1 className="display mt-6 text-[clamp(3.1rem,10.5vw,7.5rem)]">
                <span className="block">Code</span>
                <span className="block bg-gradient-to-r from-lilac via-[#b48ef7] to-purple-bright bg-clip-text pb-1 text-transparent">
                  Purple
                </span>
              </h1>

              <p className="mt-7 max-w-lg text-[1.06rem] leading-relaxed text-paper/65 sm:text-lg">
                A student robotics team at {team.school}. We design, build and program
                competition robots — and we build each other up along the way.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link to="/about" className="btn btn-light">
                  Meet the team <ArrowRight />
                </Link>
                <Link to="/sponsors" className="btn btn-ghost-light">
                  Sponsor us <ArrowUpRight />
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 font-display text-[0.6rem] tracking-[0.2em] text-paper/60 uppercase">
                <span>Est. 2016</span>
                <span aria-hidden="true" className="hidden h-3 w-px bg-white/15 sm:block" />
                <span>FIRST Robotics Competition</span>
                <span aria-hidden="true" className="hidden h-3 w-px bg-white/15 sm:block" />
                <span className="text-lilac/70">{team.binary}</span>
              </div>
            </div>

            <div className="rise-late relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem] lg:ml-auto lg:max-w-[30rem]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rotate-[2.5deg] rounded-[2rem] border border-lilac/20"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-6 -rotate-[1.5deg] rounded-[2rem] border border-lilac/10"
              />
              <Placeholder
                tone="dark"
                label="Hero photo"
                note="Team in the shop or at competition"
                ratio="4 / 5"
                className="relative rounded-[1.75rem] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]"
              />
              <div className="absolute -bottom-5 -left-2 flex items-center gap-3 rounded-2xl border border-line bg-paper p-2.5 pr-4 text-ink shadow-[0_20px_50px_-25px_rgba(0,0,0,0.65)] sm:-left-6">
                <Placeholder compact label="Logo" className="size-12 rounded-xl" />
                <div>
                  <p className="font-display text-[0.48rem] tracking-[0.2em] text-muted uppercase">
                    Mascot
                  </p>
                  <p className="text-sm leading-tight">Kangaroo logo</p>
                </div>
              </div>
              <div className="absolute -top-3 right-3 rounded-full border border-lilac/30 bg-ink/80 px-4 py-2 font-display text-[0.52rem] tracking-[0.22em] text-lilac uppercase backdrop-blur sm:right-4">
                Build season
              </div>
            </div>
          </div>

        </div>
        <Wave className="relative mt-14 block h-8 w-full text-paper sm:mt-20 sm:h-14" />
      </section>

      {/* Ticker */}
      <section aria-label="Team ticker" className="border-y border-white/10 bg-purple text-white">
        <div className="shell flex flex-wrap items-center justify-center gap-x-5 gap-y-2 py-3.5">
          {ticker.map((item, index) => (
            <span key={item} className="flex items-center gap-5">
              <span className="font-display text-[0.62rem] tracking-[0.22em] uppercase">{item}</span>
              {index < ticker.length - 1 ? <Star className="size-2 text-white/45" /> : null}
            </span>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-paper">
        <div className="shell py-12 sm:py-16">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-line">
            {stats.map((stat) => (
              <div key={stat.label} className="sm:px-7 sm:first:pl-0 sm:last:pr-0">
                <dt className="eyebrow text-muted">{stat.label}</dt>
                <dd className="mt-2 font-display text-[clamp(2.1rem,4vw,3rem)] leading-none text-ink">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Who we are */}
      <section className="bg-paper pb-20 sm:pb-28">
        <div className="shell">
          <SectionHead
            index="01"
            eyebrow="Who we are"
            title={
              <>
                Built by students.
                <br />
                For the future.
              </>
            }
            lede="A tight-knit team with a simple job: give students real engineering to do, and the support to do it well."
            action={
              <Link to="/about" className="btn btn-outline">
                About the team <ArrowRight />
              </Link>
            }
          />

          <div className="mt-11 grid gap-5 md:grid-cols-3">
            {whoWeAre.map((card, index) => (
              <Reveal key={card.label} delay={index * 80} className="h-full">
                <article className="card flex h-full flex-col p-7 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow text-purple">{card.label}</span>
                    <span className="font-display text-[0.62rem] text-ink/25">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-[1.15rem] leading-tight uppercase">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{card.body}</p>
                  <Link to={card.to} className="link-arrow mt-auto pt-7 text-purple">
                    {card.link} <ArrowRight />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Chant */}
      <section className="relative overflow-hidden bg-purple text-white">
        <div aria-hidden="true" className="dotgrid absolute inset-0 opacity-25" />
        <div className="shell relative grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="eyebrow text-lilac-soft">The team chant</p>
            <p className="display mt-5 text-[clamp(1rem,4.6vw,2.2rem)] tracking-[0.08em] whitespace-nowrap">
              1 0 1 1 0 1 1 0 0 0 0 1 1
            </p>
            <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-white/85">
              {team.number} in binary — the number you will hear from our stands, in the pit, and
              on the bus home.
            </p>
          </div>
          <div className="flex justify-center lg:justify-end">
            <Placeholder
              tone="dark"
              label="Kangaroo"
              note="Team mascot logo"
              className="size-40 rounded-full sm:size-48"
            />
          </div>
        </div>
      </section>

      {/* Season */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden="true" className="dotgrid absolute inset-0 opacity-40" />
        <div
          aria-hidden="true"
          className="absolute top-1/4 right-[-10%] size-[30rem] rounded-full bg-purple/20 blur-[130px]"
        />
        <div className="shell relative py-20 sm:py-28">
          <SectionHead
            tone="dark"
            index="02"
            eyebrow="The season"
            title={
              <>
                Six weeks.
                <br />
                One robot.
              </>
            }
            lede="Every January, FIRST releases a brand-new game. We have six weeks to design, build, wire and program a robot that can play it — then a spring of competitions to keep improving."
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <Reveal>
              <div className="grid grid-cols-2 gap-4">
                <Placeholder
                  tone="dark"
                  label="Robot photo"
                  note="Robot reveal coming soon"
                  ratio="16 / 11"
                  className="col-span-2 rounded-2xl"
                />
                <Placeholder tone="dark" label="Shop photo" note="Build season" ratio="4 / 3" className="rounded-2xl" />
                <Placeholder
                  tone="dark"
                  label="Competition photo"
                  note="Match day"
                  ratio="4 / 3"
                  className="rounded-2xl"
                />
              </div>
            </Reveal>

            <ol className="space-y-1">
              {season.map((step) => (
                <li key={step.step} className="flex gap-5 border-t border-white/10 py-6 first:border-t-0 first:pt-0">
                  <span className="pt-0.5 font-display text-[0.62rem] tracking-[0.2em] text-lilac">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.05rem] uppercase">{step.title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-paper/60">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Subteams */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="shell">
          <SectionHead
            index="03"
            eyebrow="Subteams"
            title="Every part of the build."
            lede="No one builds a competition robot alone. Find the work that fits you — there is a subteam for almost every interest."
            action={
              <Link to="/subteams" className="btn btn-outline">
                All subteams <ArrowRight />
              </Link>
            }
          />

          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subteams.map((subteam, index) => (
              <Reveal key={subteam.slug} delay={(index % 3) * 60}>
                <Link
                  to="/subteams"
                  className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple/45 hover:shadow-[0_22px_50px_-36px_rgba(21,10,36,0.6)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-[0.58rem] tracking-[0.2em] text-purple">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <ArrowUpRight className="size-4 text-ink/25 transition-colors group-hover:text-purple" />
                    </div>
                    <h3 className="mt-4 font-display text-[1.1rem] uppercase">{subteam.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{subteam.short}</p>
                  </div>
                  <span className="mt-6 font-display text-[0.55rem] tracking-[0.18em] text-muted uppercase transition-colors group-hover:text-purple">
                    {subteam.tags.join(" · ")}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="border-y border-line bg-paper-deep/60 py-20 sm:py-28">
        <div className="shell">
          <SectionHead
            index="04"
            eyebrow="Gallery"
            title="From the shop and the stands."
            lede="Team photos, build season and competition day. The full gallery is on its way."
          />

          <div className="mt-11 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {gallery.map((item, index) => (
              <Reveal
                key={item.label}
                delay={index * 60}
                className={
                  item.wide
                    ? "col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto lg:h-full"
                    : "aspect-square"
                }
              >
                <Placeholder label={item.label} className="h-full w-full" />
              </Reveal>
            ))}
          </div>

          <p className="mt-6 font-display text-[0.58rem] tracking-[0.2em] text-muted uppercase">
            Full gallery coming soon
          </p>
        </div>
      </section>

      {/* Sponsors */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="shell">
          <SectionHead
            index="05"
            eyebrow="Sponsors"
            title="The roster is open."
            lede="We are building the sponsor list from scratch for the upcoming season. Back the next robot and your organization will be the first name on the roster."
          />
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/sponsors" className="btn btn-purple">
              Sponsorship options <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBand
        align="center"
        eyebrow="Join the build"
        title="Help us build the next one."
        lede={`Students, mentors and sponsors all have a place on Team ${team.number}.`}
        primary={{ label: "Get in touch", to: "/contact" }}
        secondary={{ label: "Explore subteams", to: "/subteams" }}
      />
    </>
  );
}
