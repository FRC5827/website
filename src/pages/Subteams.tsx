import { CtaBand } from "../components/CtaBand";
import { PageHero } from "../components/PageHero";
import { Placeholder } from "../components/Placeholder";
import { Reveal } from "../components/Reveal";
import { SectionHead } from "../components/SectionHead";
import { subteams, team } from "../data/site";
import { usePageTitle } from "../lib/usePageTitle";

export function Subteams() {
  usePageTitle("Subteams — Code Purple | FRC Team 5827");

  return (
    <>
      <PageHero
        eyebrow="Subteams"
        title={
          <>
            Nine teams.
            <br />
            One robot.
          </>
        }
        lede="No one builds a competition robot alone. Each subteam owns a piece of the machine or the season — and all of them report back to the same build."
      />

      <section className="bg-paper py-20 sm:py-28">
        <div className="shell">
          <SectionHead
            index="01"
            eyebrow="Where you fit"
            title="Pick the work that pulls you in."
            lede="You do not need experience to join a subteam. You need to show up, ask questions and be willing to learn. Every lead on this team started somewhere."
          />

          <div className="mt-11 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {subteams.map((subteam, index) => (
              <Reveal key={subteam.slug} delay={(index % 3) * 70} className="h-full">
                <article className="card flex h-full flex-col overflow-hidden">
                  <Placeholder
                    label={`${subteam.name} photo`}
                    note={`${String(index + 1).padStart(2, "0")} / ${subteam.name}`}
                    ratio="16 / 10"
                    className="rounded-none border-0 border-b border-line"
                  />
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="eyebrow text-purple">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[0.6rem] tracking-[0.18em] text-muted uppercase">
                        Subteam
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-[1.35rem] uppercase">{subteam.name}</h3>
                    <p className="mt-3 text-[0.94rem] leading-relaxed text-muted">{subteam.body}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {subteam.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-line px-3 py-1 font-display text-[0.6rem] tracking-[0.12em] text-muted uppercase"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep/60 py-20 sm:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow text-purple">A typical week</p>
            <h2 className="display mt-5 text-[clamp(1.9rem,4vw,3rem)]">
              Meetings, machines, and a deadline that does not move.
            </h2>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-muted">
              During build season, subteams work in parallel, then come together for design
              reviews, integration and test. It is busy, loud and genuinely fun.
            </p>
            <ul className="mt-7 space-y-3 text-sm text-muted">
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-purple" />
                New members learn alongside experienced students and mentors.
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-purple" />
                No prior experience required — training happens on the team.
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-purple" />
                Students from other {team.district} schools are welcome.
              </li>
            </ul>
          </div>
          <Placeholder
            label="Shop photo"
            note="Students working in the metal lab"
            ratio="4 / 3"
            className="rounded-2xl"
          />
        </div>
      </section>

      <CtaBand
        eyebrow="Join the team"
        title="Find your subteam this season."
        lede="Come to a meeting and we will help you find the right fit."
        primary={{ label: "Contact the team", to: "/contact" }}
        secondary={{ label: "Meet the leadership", to: "/leadership" }}
      />
    </>
  );
}
