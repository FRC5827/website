import { Link } from "react-router-dom";
import { contact, nav, team } from "../data/site";
import { ArrowUpRight, GitHubIcon, InstagramIcon, YouTubeIcon } from "./Icons";
import { Logo } from "./Logo";

const explore = nav.slice(0, 3);
const teamLinks = nav.slice(3);

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div aria-hidden="true" className="dotgrid absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-32 size-[28rem] rounded-full bg-purple/25 blur-[130px]"
      />
      <div className="shell relative pt-16 pb-10 sm:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.7fr_1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-paper/60">
              A student robotics team at {team.school} in {team.city}, {team.state}. We build
              competition robots — and the people who build them.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <a
                href={contact.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Code Purple on Instagram"
                className="grid size-9 place-items-center rounded-full border border-white/15 text-paper/70 transition-colors hover:border-lilac hover:text-lilac"
              >
                <InstagramIcon />
              </a>
              <a
                href={contact.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="Code Purple on YouTube"
                className="grid size-9 place-items-center rounded-full border border-white/15 text-paper/70 transition-colors hover:border-lilac hover:text-lilac"
              >
                <YouTubeIcon />
              </a>
              <a
                href={team.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Code Purple on GitHub"
                className="grid size-9 place-items-center rounded-full border border-white/15 text-paper/70 transition-colors hover:border-lilac hover:text-lilac"
              >
                <GitHubIcon />
              </a>
            </div>
          </div>

          <div>
            <h2 className="eyebrow text-lilac">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {explore.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-paper/65 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-lilac">Team</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {teamLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-paper/65 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-lilac">Get in touch</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="text-paper/65">
                {team.school}
                <br />
                <span className="text-paper/60">
                  {team.city}, {team.state}
                </span>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="text-paper/60 transition-colors hover:text-white">
                  {contact.email}
                </a>
              </li>
            </ul>
            <Link to="/sponsors" className="link-arrow mt-6 text-lilac">
              Become a sponsor <ArrowUpRight />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Code Purple · FRC Team {team.number}. All rights reserved.
          </p>
          <p className="font-display tracking-[0.2em]">{team.binary}</p>
        </div>
        <p className="mt-3 text-xs text-paper/50">
          Site under construction — team photos are placeholders.
        </p>
      </div>

      <div aria-hidden="true" className="shell pointer-events-none relative pt-10 pb-5 select-none">
        <p className="display text-center text-[clamp(3.75rem,13vw,9.5rem)] leading-[0.8] text-white/[0.055]">
          {team.number}
        </p>
      </div>
    </footer>
  );
}
