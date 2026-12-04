import { useEffect, type ReactNode } from "react";

/** Opens a collapsible research panel targeted by hash and scrolls it into view. */
function openPanelById(id: string) {
  if (!id) return;
  const el = document.getElementById(id);
  if (el instanceof HTMLDetailsElement && !el.open) {
    el.open = true;
    requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
  }
}

export default function ResearchArea({ children }: { children: ReactNode }) {
  useEffect(() => {
    const syncFromHash = () => openPanelById(decodeURIComponent(window.location.hash.slice(1)));

    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      const href = anchor?.getAttribute("href");
      if (!href || href.length < 2) return;
      openPanelById(decodeURIComponent(href.slice(1)));
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <section
      aria-labelledby="research-title"
      className="mx-auto max-w-[1320px] px-5 py-10 md:px-10 md:py-14"
    >
      <div className="border-t-2 border-forest pt-8 md:pt-10">
        <h2
          id="research-title"
          className="font-serif text-[clamp(1.8rem,3vw,2.5rem)] font-semibold leading-tight text-forest"
        >
          About the research
        </h2>
        <p className="mt-3 text-[1.05rem] leading-relaxed text-ink/85 md:text-[1.12rem]">
          The demonstration above uses synthetic values. The methodology, reported results, and
          Grad-CAM explainability are summarised below.
        </p>
      </div>
      <div className="mt-8">{children}</div>
    </section>
  );
}
