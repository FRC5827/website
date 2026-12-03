import { Link } from "react-router-dom";
import { ArrowRight } from "../components/Icons";
import { Wave } from "../components/Wave";
import { usePageTitle } from "../lib/usePageTitle";

export function NotFound() {
  usePageTitle("Page not found — Code Purple | FRC Team 5827");

  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div aria-hidden="true" className="dotgrid absolute inset-0 opacity-50" />
      <div className="shell relative flex min-h-[80vh] flex-col items-center justify-center py-32 text-center">
        <p className="eyebrow text-lilac">Error 404</p>
        <p className="display mt-4 text-[clamp(4rem,18vw,12rem)] leading-none text-paper">
          4<span className="text-purple-bright">0</span>4
        </p>
        <h1 className="display mt-6 text-[clamp(1.5rem,3vw,2.25rem)]">This page left the field.</h1>
        <p className="mt-4 max-w-md text-paper/60">
          The page you are looking for does not exist — or it moved during the rebuild.
        </p>
        <Link to="/" className="btn btn-light mt-8">
          Back to home <ArrowRight />
        </Link>
      </div>
      <Wave className="relative block h-10 w-full text-paper sm:h-14" />
    </section>
  );
}
