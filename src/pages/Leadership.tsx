import { CtaBand } from "../components/CtaBand";
import { PageHero } from "../components/PageHero";
import { Placeholder } from "../components/Placeholder";
import { Reveal } from "../components/Reveal";
import { SectionHead } from "../components/SectionHead";
import { mentors, studentLeads, type LeadershipRole } from "../data/site";
import { usePageTitle } from "../lib/usePageTitle";

function LeadCard({ lead }: { lead: LeadershipRole }) {
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <Placeholder
        label="Headshot"
        ratio="1 / 1"
        className="rounded-none border-0 border-b border-line"
      />
      <div className="flex flex-1 flex-col p-4">
        <p className="font-display text-[0.6rem] tracking-[0.18em] text-purple uppercase">
          {lead.group === "C-Suite" ? "C-Suite" : "Subteam lead"}
        </p>
        <h4 className="mt-2 font-display text-[0.82rem] leading-tight uppercase">{lead.role}</h4>
        <p className="mt-1.5 text-[0.7rem] text-muted">Photo & bio coming soon</p>
        {lead.blurb ? (
          <p className="mt-3 text-[0.78rem] leading-relaxed text-muted">{lead.blurb}</p>
        ) : null}
      </div>
    </article>
  );
}

export function Leadership() {
  usePageTitle("Leadership — Code Purple | FRC Team 5827");

  return (
    <>
      <PageHero
        eyebrow="Leadership & mentors"
        title={
          <>
            The people
            <br />
            behind the robot.
          </>
        }
        lede="Student leads keep nine subteams moving in the same direction. Mentors bring the experience, perspective and steady hands that make it possible."
        aside={
          <Placeholder
            tone="dark"
            label="Leadership photo"
            note="Student leads and mentors"
            ratio="16 / 10"
            className="rounded-2xl"
          />
        }
      />

      <section className="bg-paper py-20 sm:py-28">
        <div className="shell">
          <SectionHead
            index="01"
            eyebrow="How it works"
            title="Students lead. Mentors guide."
            lede="Student leads are selected by a panel of past leads and mentors, and are responsible for bringing the individual subteams together into one team."
          />

          <div className="mt-11 grid gap-5 md:grid-cols-3">
            {[
              {
                label: "Student leads",
                body: "Subteam leads run meetings, set priorities and report progress at team-wide reviews.",
              },
              {
                label: "Mentors",
                body: "Volunteers, parents and industry mentors support every subteam — from machining to software architecture.",
              },
              {
                label: "One team",
                body: "Leads and mentors work together across the season so the robot, the budget and the schedule stay in sync.",
              },
            ].map((item, index) => (
              <Reveal key={item.label} delay={index * 80} className="h-full">
                <article className="card h-full p-7">
                  <span className="eyebrow text-purple">{item.label}</span>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper pb-20 sm:pb-28">
        <div className="shell pt-16 sm:pt-20">
          <SectionHead
            index="02"
            eyebrow="Student leadership"
            title="Meet the student leads."
            lede="The team is led by a student C-Suite and a team of subteam leads. Photos, names and bios are on the way."
          />

          <h3 className="mt-12 font-display text-[0.72rem] tracking-[0.2em] text-muted uppercase">
            C-Suite
          </h3>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {studentLeads
              .filter((lead) => lead.group === "C-Suite")
              .map((lead, index) => (
                <Reveal key={lead.role} delay={index * 50} className="h-full">
                  <LeadCard lead={lead} />
                </Reveal>
              ))}
          </div>

          <h3 className="mt-12 font-display text-[0.72rem] tracking-[0.2em] text-muted uppercase">
            Subteam leads
          </h3>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {studentLeads
              .filter((lead) => lead.group === "Lead")
              .map((lead, index) => (
                <Reveal key={lead.role} delay={(index % 4) * 50} className="h-full">
                  <LeadCard lead={lead} />
                </Reveal>
              ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-paper sm:py-28">
        <div className="shell">
          <SectionHead
            tone="dark"
            index="03"
            eyebrow="Mentors"
            title="The adults in the room."
            lede="Our mentors are volunteers, parents and industry professionals who give their time to make the team better, supporting students across every subteam."
          />

          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mentors.map((mentor, index) => (
              <Reveal key={mentor.role} delay={(index % 3) * 60} className="h-full">
                <article className="flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <Placeholder
                    compact
                    tone="dark"
                    label="Photo"
                    className="size-16 shrink-0 rounded-xl"
                  />
                  <div>
                    <h3 className="font-display text-[0.95rem] uppercase">{mentor.role}</h3>
                    <p className="mt-1 text-xs text-paper/60">Photo & bio coming soon</p>
                    <p className="mt-2 text-sm leading-relaxed text-paper/60">{mentor.blurb}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Mentor with us"
        title="Good robots need good adults."
        lede="If you have engineering, software, machining or operations experience — and a few hours a week — we would love to talk."
        primary={{ label: "Contact the team", to: "/contact" }}
        secondary={{ label: "Sponsor us", to: "/sponsors" }}
      />
    </>
  );
}
