import { CtaBand } from "../components/CtaBand";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { SectionHead } from "../components/SectionHead";
import { MailIcon } from "../components/Icons";
import { contact, sponsorReasons, sponsorWays, team } from "../data/site";
import { usePageTitle } from "../lib/usePageTitle";

const packetMailto = `mailto:${contact.email}?subject=Sponsorship%20packet%20-%20Team%205827`;

export function Sponsors() {
  usePageTitle("Sponsors — Code Purple | FRC Team 5827");

  return (
    <>
      <PageHero
        eyebrow="Sponsors"
        title={
          <>
            Fund the
            <br />
            next build.
          </>
        }
        lede={`Team ${team.number} is building its sponsor roster from scratch for the upcoming season. Sponsorship pays for the parts, tools, travel and shop time that keep 90+ students building.`}
        action={
          <a href={packetMailto} className="btn btn-light">
            Request the sponsor packet <MailIcon />
          </a>
        }
      />

      <section className="bg-paper py-20 sm:py-28">
        <div className="shell">
          <SectionHead
            index="01"
            eyebrow="Why sponsor"
            title="What your support actually buys."
            lede="Sponsorship is not a logo on a banner. It is the difference between a concept and a robot that competes."
          />

          <div className="mt-11 grid gap-5 md:grid-cols-3">
            {sponsorReasons.map((reason, index) => (
              <Reveal key={reason.title} delay={index * 80} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-7">
                  <span className="font-display text-[0.6rem] tracking-[0.22em] text-purple">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 font-display text-[1.05rem] leading-tight uppercase">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{reason.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-20 text-paper sm:py-28">
        <div aria-hidden="true" className="dotgrid absolute inset-0 opacity-40" />
        <div className="shell relative grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-start">
          <div>
            <SectionHead
              tone="dark"
              index="02"
              eyebrow="Ways to sponsor"
              title="Three ways in."
              lede="We work with each sponsor on recognition and on updates through the season."
            />
            <div className="mt-9 space-y-4">
              {sponsorWays.map((way) => (
                <div
                  key={way.label}
                  className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:gap-8"
                >
                  <h3 className="w-full shrink-0 font-display text-[0.85rem] uppercase sm:w-44">
                    {way.label}
                  </h3>
                  <p className="text-[0.95rem] leading-relaxed text-paper/60">{way.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-purple p-8 text-white">
            <p className="eyebrow text-lilac-soft">Sponsor packet</p>
            <h3 className="display mt-4 text-[clamp(1.6rem,3vw,2.2rem)]">Let's build together.</h3>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-white/85">
              Ask for the sponsorship overview and we will walk you through levels, recognition
              and where the money goes.
            </p>
            <a href={packetMailto} className="btn btn-light mt-7">
              Request the packet <MailIcon />
            </a>
            <div className="mt-8 border-t border-white/15 pt-5 text-xs text-white/85">
              <p>Team {team.number} · {team.school}</p>
              <p className="mt-1">{team.city}, {team.state}</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Become a sponsor"
        title="Put your name on the next build."
        lede="We will send the sponsorship overview and answer any questions."
        primary={{ label: "Contact the team", to: "/contact" }}
        secondary={{ label: "Meet the team", to: "/about" }}
      />
    </>
  );
}
