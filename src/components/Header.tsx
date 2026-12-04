import { useEffect, useState } from "react";
import Logo from "./Logo";

const LINKS = [
  { href: "#demo", id: "demo", label: "Classification Demo" },
  { href: "#methodology", id: "methodology", label: "Methodology" },
  { href: "#results", id: "results", label: "Results" },
] as const;

type SectionId = (typeof LINKS)[number]["id"];

export default function Header() {
  const [active, setActive] = useState<SectionId>("demo");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let frame = 0;

    const updateActive = () => {
      frame = 0;
      const threshold = Math.min(260, window.innerHeight * 0.35);
      let current: SectionId = "demo";
      for (const link of LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = link.id;
        }
      }
      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActive);
    };

    const onHash = () => {
      const hashId = window.location.hash.slice(1) as SectionId;
      if (LINKS.some((l) => l.id === hashId)) {
        setActive(hashId);
      } else {
        updateActive();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onHash);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <>
      <a
        href="#main"
        className="fixed left-3 top-3 z-50 -translate-y-[200%] bg-forest px-4 py-2.5 text-[15px] font-semibold text-ivory focus:translate-y-0"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-30 bg-ivory">
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <div className="flex flex-wrap items-stretch justify-between border-x-2 border-b-2 border-forest bg-paper md:flex-nowrap">
            <a
              href="#overview"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[52px] items-center gap-2.5 px-4 transition-colors duration-150 hover:bg-sage-soft md:border-r-2 md:border-forest md:px-6"
              aria-label="DermaAI, back to top"
            >
              <Logo size={26} />
              <span className="font-serif text-[1.55rem] font-semibold leading-none tracking-[-0.01em] text-forest md:text-[1.65rem]">
                DermaAI
              </span>
            </a>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="primary-nav"
              onClick={() => setMenuOpen((o) => !o)}
              className="ml-auto flex min-h-[52px] items-center gap-3 border-l-2 border-forest px-4 font-serif text-[1rem] font-semibold text-forest transition-colors duration-150 hover:bg-sage-soft md:hidden"
            >
              <span>{menuOpen ? "Close" : "Sections"}</span>
              <span className="relative block h-4 w-4" aria-hidden="true">
                <span className="absolute left-0 top-1/2 h-[2px] w-4 -translate-y-1/2 bg-forest" />
                <span
                  className={`absolute left-1/2 top-0 h-4 w-[2px] -translate-x-1/2 bg-forest transition-transform duration-200 ${
                    menuOpen ? "scale-y-0" : ""
                  }`}
                />
              </span>
            </button>

            <nav
              id="primary-nav"
              aria-label="Primary"
              className={`${
                menuOpen ? "flex" : "hidden"
              } w-full flex-col border-t-2 border-forest md:flex md:w-auto md:flex-1 md:flex-row md:items-stretch md:border-t-0`}
            >
              {LINKS.map((l) => {
                const isActive = active === l.id;
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-12 items-center justify-between border-t border-rule px-4 font-serif text-[1.02rem] transition-colors duration-150 first:border-t-0 focus-visible:relative focus-visible:z-10 md:min-h-[52px] md:flex-1 md:justify-center md:whitespace-nowrap md:border-l md:border-t-0 md:px-3 md:first:border-l-0 lg:px-5 ${
                      isActive
                        ? "bg-sage font-semibold text-forest-deep"
                        : "bg-paper text-forest-deep hover:bg-sage-soft"
                    }`}
                  >
                    <span>{l.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
