/* Vanilla interactions for the static site: mobile menu and scroll reveals. */
(() => {
  const menuButton = document.querySelector(
    'button[aria-controls="mobile-menu"]',
  );
  const menu = document.getElementById("mobile-menu");

  if (menuButton && menu) {
    const setOpen = (open) => {
      menu.hidden = !open;
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.style.overflow = open ? "hidden" : "";
    };

    menuButton.addEventListener("click", () => setOpen(menu.hidden));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) setOpen(false);
    });

    window
      .matchMedia("(min-width: 1024px)")
      .addEventListener("change", (event) => {
        if (event.matches && !menu.hidden) setOpen(false);
      });

    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });
  }

  const reveals = Array.from(document.querySelectorAll(".reveal"));
  if (!reveals.length) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    // Start the reveal just before the element reaches the viewport, so the
    // fade is already under way when it becomes readable instead of starting
    // after the reader has scrolled past it.
    { rootMargin: "10% 0px 20% 0px", threshold: 0 },
  );

  reveals.forEach((element) => observer.observe(element));
})();
