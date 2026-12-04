import { useState, type ReactNode } from "react";

interface Props {
  id: string;
  title: string;
  intro?: ReactNode;
  tone?: "ivory" | "paper";
  /** Render as an expandable panel inside the "About the research" area. */
  collapsible?: boolean;
  /** Whether a collapsible panel starts open (defaults to true). */
  defaultOpen?: boolean;
  /** One-line summary shown on the panel header. */
  summary?: string;
  children: ReactNode;
}

export function SubsectionHeader({
  title,
  subtitle,
  marginClass = "mb-3",
}: {
  title: string;
  subtitle?: ReactNode;
  marginClass?: string;
}) {
  return (
    <div className={`${marginClass} flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1`}>
      <h4 className="font-serif text-[1.35rem] font-semibold leading-snug text-forest md:text-[1.5rem]">
        {title}
      </h4>
      {subtitle && (
        <p className="text-[14.5px] leading-snug text-muted md:text-[0.98rem]">{subtitle}</p>
      )}
    </div>
  );
}

export default function Section({
  id,
  title,
  intro,
  tone = "ivory",
  collapsible,
  defaultOpen = true,
  summary,
  children,
}: Props) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  if (collapsible) {
    return (
      <details
        id={id}
        open={isOpen}
        onToggle={(e) => setIsOpen(e.currentTarget.open)}
        className="group border-2 border-forest bg-paper [&+details]:border-t-0"
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-5 transition-colors duration-150 hover:bg-sage-soft md:px-8 md:py-6 [&::-webkit-details-marker]:hidden">
          <span>
            <h3
              id={`${id}-title`}
              className="font-serif text-[1.5rem] font-semibold leading-tight text-forest md:text-[1.9rem]"
            >
              {title}
            </h3>
            {summary && (
              <span className="mt-1 block text-[15px] text-muted md:text-[1.05rem]">{summary}</span>
            )}
          </span>
          <span className="flex shrink-0 items-center gap-3 text-[15px] font-semibold text-forest">
            <span className="hidden sm:inline group-open:hidden">Show</span>
            <span className="hidden sm:group-open:inline">Hide</span>
            {/* Plus that turns into a minus when the panel is open */}
            <span
              className="relative block h-9 w-9 rounded-[4px] border-2 border-forest"
              aria-hidden="true"
            >
              <span className="absolute left-1/2 top-1/2 h-[2px] w-4 -translate-x-1/2 -translate-y-1/2 bg-forest" />
              <span className="absolute left-1/2 top-1/2 h-4 w-[2px] -translate-x-1/2 -translate-y-1/2 bg-forest transition-transform duration-200 group-open:scale-y-0" />
            </span>
          </span>
        </summary>
        <div className="border-t-2 border-forest px-5 pb-10 pt-6 md:px-8 md:pb-12">
          {intro && (
            <div className="text-[1.05rem] leading-relaxed text-ink/85 md:text-[1.12rem]">
              {intro}
            </div>
          )}
          <div className="mt-8">{children}</div>
        </div>
      </details>
    );
  }

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={tone === "paper" ? "border-y-2 border-forest bg-paper" : ""}
    >
      <div className="mx-auto max-w-[1320px] px-5 py-10 md:px-10 md:py-14">
        <div className={tone === "paper" ? "" : "border-t-2 border-forest pt-8 md:pt-10"}>
          <h2
            id={`${id}-title`}
            className="max-w-[28ch] font-serif text-[clamp(2rem,3.8vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.015em] text-forest text-balance"
          >
            {title}
          </h2>
          {intro && (
            <div className="mt-4 text-[1.08rem] leading-relaxed text-ink/85 md:text-[1.15rem]">
              {intro}
            </div>
          )}
        </div>
        <div className="mt-8 md:mt-12">{children}</div>
      </div>
    </section>
  );
}
