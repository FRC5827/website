import { Fragment } from "react";
import { CtaBand } from "../components/CtaBand";
import { PageHero } from "../components/PageHero";
import { Placeholder } from "../components/Placeholder";
import { SectionHead } from "../components/SectionHead";
import {
  ArrowUpRight,
  ChartIcon,
  GitHubIcon,
  InstagramIcon,
  MailIcon,
  PinIcon,
  TikTokIcon,
  YouTubeIcon,
} from "../components/Icons";
import { contact, team } from "../data/site";
import { usePageTitle } from "../lib/usePageTitle";

const channels = [
  {
    label: "Email",
    value: contact.email,
    note: "The best way to reach the team.",
    Icon: MailIcon,
    href: `mailto:${contact.email}`,
  },
  {
    label: "Location",
    value: team.school,
    note: `North wing robotics room · ${team.city}, ${team.state}`,
    Icon: PinIcon,
    href: team.schoolUrl,
  },
  {
    label: "Instagram",
    value: "@codepurple5827",
    note: "Photos, events and match days.",
    Icon: InstagramIcon,
    href: contact.instagram,
  },
  {
    label: "YouTube",
    value: "@CodePurple-pm3so",
    note: "Robot reveals and competition video.",
    Icon: YouTubeIcon,
    href: contact.youtube,
  },
  {
    label: "TikTok",
    value: "@codepurple5827",
    note: "Short clips from the shop.",
    Icon: TikTokIcon,
    href: contact.tiktok,
  },
  {
    label: "The Blue Alliance",
    value: "team/5827",
    note: "Match results and event history.",
    Icon: ChartIcon,
    href: contact.tba,
  },
  {
    label: "GitHub",
    value: "github.com/codepurplewebsite/codepurple",
    note: "Team GitHub repository.",
    Icon: GitHubIcon,
    href: team.github,
  },
];

/** Long handles wrap at "/" and "@" instead of breaking mid-word. */
function BreakableValue({ value }: { value: string }) {
  return (
    <>
      {value.split(/([/@])/).map((part, index) =>
        part === "/" || part === "@" ? (
          <Fragment key={index}>
            {part}
            <wbr />
          </Fragment>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export function Contact() {
  usePageTitle("Contact — Code Purple | FRC Team 5827");

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let's
            <br />
            talk.
          </>
        }
        lede="Questions about joining, mentoring or sponsoring? Reach out — we are easier to find than our robot is to build."
      />

      <section className="bg-paper py-20 sm:py-28">
        <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <div className="min-w-0">
            <SectionHead
              index="01"
              eyebrow="Reach the team"
              title="Where to find us."
              lede="The quickest way to reach us is email. We are also on Instagram, YouTube and The Blue Alliance."
            />

            <a href={`mailto:${contact.email}`} className="btn btn-solid mt-7 w-full sm:w-auto">
              Email the team <MailIcon />
            </a>

            <ul className="mt-7 min-w-0 space-y-3">
              {channels.map(({ label, value, note, Icon, href }) => {
                const inner = (
                  <div className="flex min-w-0 items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-white text-purple">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="eyebrow text-muted">{label}</p>
                      <p className="mt-1.5 font-display text-[0.8rem] break-words uppercase sm:text-[0.92rem]">
                        <BreakableValue value={value} />
                      </p>
                      <p className="mt-1 text-sm text-muted">{note}</p>
                    </div>
                  </div>
                );

                return (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                      className="group flex min-w-0 items-center justify-between gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-purple/45"
                    >
                      {inner}
                      <ArrowUpRight className="size-4 shrink-0 text-ink/30 transition-colors group-hover:text-purple" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="min-w-0">
            <Placeholder
              label="Map"
              note="Campus map goes here"
              ratio="5 / 4"
              className="rounded-2xl"
            />
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-white p-5">
                <p className="eyebrow text-purple">Students & families</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Interested in joining? Students from any {team.district} school are welcome to
                  come to a meeting and see what we do.
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-white p-5">
                <p className="eyebrow text-purple">Sponsors & mentors</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Ask for our sponsorship overview or come visit the shop during build season.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-deep/60 py-16">
        <div className="shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="eyebrow text-purple">Meeting times</h2>
            <p className="mt-2 max-w-xl text-[1.02rem] leading-relaxed text-muted">
              For the current meeting schedule and build season hours, email the team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${contact.email}`} className="btn btn-solid">
              <MailIcon /> Email the team
            </a>
            <a href={team.schoolUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
              School site <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Sponsorship"
        title="Or start with a sponsorship."
        lede="Support the team and we will keep you posted all season — from kickoff to the last match."
        primary={{ label: "Sponsorship details", to: "/sponsors" }}
        secondary={{ label: "About the team", to: "/about" }}
      />
    </>
  );
}
