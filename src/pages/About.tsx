import { Link } from "react-router-dom";
import { CtaBand } from "../components/CtaBand";
import { PageHero } from "../components/PageHero";
import { Placeholder } from "../components/Placeholder";
import { Reveal } from "../components/Reveal";
import { SectionHead } from "../components/SectionHead";
import { Wave } from "../components/Wave";
import { ArrowUpRight } from "../components/Icons";
import { team, timeline, values } from "../data/site";
import { usePageTitle } from "../lib/usePageTitle";

const teamCard: [string, string][] = [
  ["Founded", String(team.founded)],
  ["School", team.school],
  ["District", team.district],
  ["Home", `${team.city}, ${team.state}`],
  ["League", "FIRST Robotics Competition"],
  ["Mascot", "Kangaroo"],
  ["Colors", "Purple & white"],
  ["Chant", team.binary],
];

export function About() {
  usePageTitle("About — Code Purple | FRC Team 5827");

  return (
    <>
      <PageHero
        eyebrow="About the team"
        title={
          <>
            Who we
            <br />
            are.
          </>
        }
        lede="A high school robotics team from Kirkland, Washington, with purple shirts, a kangaroo mascot, and a habit of building serious machines."
        aside={
          <Placeholder
            tone="dark"
            label="Team photo"
            note="Whole-team photo"
            ratio="16 / 10"
            className="rounded-2xl"
          />
        }
      />

      {/* Intro + team card */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <p className="eyebrow text-purple">The short version</p>
            <h2 className="display mt-5 max-w-2xl text-[clamp(1.85rem,4vw,3rem)]">
              A student team that builds real competition robots.
            </h2>
            <div className="mt-6 max-w-2xl space-y-4 text-[1.02rem] leading-relaxed text-muted">
              <p>
                Team {team.number} Code Purple is a high school robotics team from {team.city},{" "}
                {team.state}. We compete in the{" "}
                <a
                  href={team.first}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 border-b border-purple/40 text-ink transition-colors hover:border-purple hover:text-purple"
                >
                  FIRST Robotics Competition
                  <ArrowUpRight className="size-3.5" />
                </a>
                , an international league where every team gets six weeks to design, build and
                program a robot for a brand-new game.
              </p>
              <p>
                Our team is made up of students from {team.school} and several other schools in the{" "}
                {team.district}, along with parents, mentors and volunteers who are just as
                interested in robotics as the students are.
              </p>
              <p>
                We operate out of three rooms — a metal lab, a wood lab and a classroom — with the
                support of the school and district administration. It is a real shop, run by
                students, and it is where the season actually happens.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/subteams" className="btn btn-solid">
                Explore our subteams
              </Link>
              <Link to="/leadership" className="btn btn-outline">
                Meet the leadership
              </Link>
            </div>
          </div>

          <aside className="h-fit rounded-3xl border border-line bg-white p-7 shadow-[0_30px_60px_-50px_rgba(21,10,36,0.5)] sm:p-8">
            <p className="eyebrow text-purple">Team card</p>
            <dl className="mt-5 divide-y divide-line text-sm">
              {teamCard.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-5 py-3">
                  <dt className="text-muted">{label}</dt>
                  <dd className="text-right font-medium text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* Signature strip */}
      <section className="bg-ink py-14 text-paper sm:py-16">
        <div className="shell grid gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/10">
          <div className="sm:pr-8">
            <p className="eyebrow text-lilac">Our color</p>
            <div className="mt-4 flex items-center gap-4">
              <span
                aria-hidden="true"
                className="size-12 shrink-0 rounded-xl bg-purple ring-1 ring-white/20"
              />
              <div>
                <p className="font-display text-sm uppercase">Purple</p>
                <p className="mt-1 text-xs text-paper/50">Head to toe, every competition.</p>
              </div>
            </div>
          </div>
          <div className="sm:px-8">
            <p className="eyebrow text-lilac">Our mascot</p>
            <div className="mt-4 flex items-center gap-4">
              <Placeholder compact label="Logo" className="size-12 shrink-0 rounded-xl" tone="dark" />
              <div>
                <p className="font-display text-sm uppercase">Kangaroo</p>
                <p className="mt-1 text-xs text-paper/50">Logo placeholder — artwork coming.</p>
              </div>
            </div>
          </div>
          <div className="sm:pl-8">
            <p className="eyebrow text-lilac">Our chant</p>
            <p className="mt-4 font-display text-sm tracking-[0.12em] text-paper">{team.binary}</p>
            <p className="mt-2 text-xs text-paper/50">{team.number}, in binary.</p>
          </div>
        </div>
      </section>

      {/* Mission + values */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="shell">
          <SectionHead
            index="02"
            eyebrow="Mission"
            title="STEM should be open to everyone."
            lede="Team 5827 works to provide equitable opportunities in STEM to students of all ages. We introduce FIRST, teach real engineering skills, and help students carry those skills past high school."
          />

          <div className="mt-11 grid gap-5 md:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 80} className="h-full">
                <article className="card flex h-full flex-col p-7 sm:p-8">
                  <span className="font-display text-[0.6rem] tracking-[0.22em] text-purple">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 font-display text-[1.1rem] leading-tight uppercase">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{value.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t border-line bg-paper-deep/60 py-20 sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="h-fit lg:sticky lg:top-28">
            <SectionHead
              index="03"
              eyebrow="History"
              title="A decade in the shop."
              lede="From a third-floor classroom to three labs and 90+ students — the team has changed a lot since 2016."
            />
            <Reveal className="mt-8 hidden lg:block">
              <Placeholder label="Archive photo" note="Early team photo" ratio="4 / 3" className="rounded-2xl" />
            </Reveal>
          </div>

          <div className="relative">
            <span aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-px bg-line" />
            <ol>
              {timeline.map((entry) => (
                <li key={entry.year} className="relative grid grid-cols-[16px_1fr] gap-6 pb-10 last:pb-0">
                <span className="mt-1.5 size-[15px] rounded-full border-2 border-purple bg-paper" />
                <div>
                  <p className="font-display text-[0.6rem] tracking-[0.22em] text-purple">{entry.year}</p>
                  <h3 className="mt-2 font-display text-[1.05rem] uppercase">{entry.title}</h3>
                  <p className="mt-2 max-w-xl text-[0.95rem] leading-relaxed text-muted">{entry.body}</p>
                </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden="true" className="dotgrid absolute inset-0 opacity-40" />
        <div className="shell relative grid gap-10 py-20 sm:py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHead
              tone="dark"
              index="04"
              eyebrow="Location"
              title="Find us in Kirkland."
              lede="We operate out of the robotics room in the north wing of Lake Washington High School."
            />
            <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-lilac/70">School</dt>
                <dd className="mt-1.5 text-paper/70">{team.school}</dd>
              </div>
              <div>
                <dt className="eyebrow text-lilac/70">City</dt>
                <dd className="mt-1.5 text-paper/70">
                  {team.city}, {team.state}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-lilac/70">Shop</dt>
                <dd className="mt-1.5 text-paper/70">North wing robotics room</dd>
              </div>
              <div>
                <dt className="eyebrow text-lilac/70">Rooms</dt>
                <dd className="mt-1.5 text-paper/70">Metal lab · wood lab · classroom</dd>
              </div>
            </dl>
            <a
              href={team.schoolUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost-light mt-8"
            >
              School website <ArrowUpRight />
            </a>
          </div>
          <Placeholder
            tone="dark"
            label="Map"
            note="Campus map goes here"
            ratio="16 / 11"
            className="rounded-2xl"
          />
        </div>
        <Wave className="relative block h-9 w-full text-paper sm:h-12" />
      </section>

      <CtaBand
        title="Come build with us."
        lede="Whether you want to join the team, mentor a subteam or sponsor the program, there is a way in."
      />
    </>
  );
}
