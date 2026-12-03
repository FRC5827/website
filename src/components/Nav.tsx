import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav } from "../data/site";
import { CloseIcon, MenuIcon } from "./Icons";
import { Logo } from "./Logo";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="shell pt-4 sm:pt-5">
        <div
          className={`flex items-center justify-between gap-3 rounded-full border px-3 py-2 backdrop-blur-xl transition-all duration-300 sm:px-4 sm:py-2.5 ${
            scrolled
              ? "border-line bg-paper shadow-[0_18px_45px_-30px_rgba(21,10,36,0.65)]"
              : "border-white/60 bg-paper shadow-[0_12px_35px_-28px_rgba(21,10,36,0.5)]"
          }`}
        >
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-2 text-[0.9rem] transition-colors ${
                    isActive
                      ? "bg-ink text-paper"
                      : "text-ink/65 hover:bg-ink/5 hover:text-ink"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/sponsors"
              className="btn btn-purple hidden !px-5 !py-2.5 !text-[0.82rem] sm:inline-flex"
            >
              Sponsor us
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-10 place-items-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:border-purple/40 hover:text-purple lg:hidden"
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {open ? (
          <div
            id="mobile-menu"
            className="rise mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-[1.6rem] border border-line bg-paper p-3 shadow-[0_30px_60px_-40px_rgba(21,10,36,0.6)] lg:hidden"
          >
            <nav aria-label="Mobile" className="grid">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3 text-[1.02rem] transition-colors ${
                      isActive ? "bg-ink text-paper" : "text-ink/75 hover:bg-ink/5"
                    }`
                  }
                >
                  {item.label}
                  <span className="font-display text-[0.6rem] tracking-[0.18em] uppercase opacity-40">
                    5827
                  </span>
                </NavLink>
              ))}
            </nav>
            <Link to="/sponsors" className="btn btn-purple mt-2 w-full">
              Sponsor us
            </Link>
          </div>
        ) : null}
      </div>
    </header>
  );
}
