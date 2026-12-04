import type { KeyboardEvent } from "react";
import BulletList from "./BulletList";
import Section from "./Section";
import { CLASS_ORDER, CONDITIONS, type ClassId } from "../data/classes";

interface Props {
  selected: ClassId;
  onSelect: (id: ClassId) => void;
  sampleClass: ClassId | null;
}

export default function ConditionGuide({ selected, onSelect, sampleClass }: Props) {
  const c = CONDITIONS[selected];

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = CLASS_ORDER.indexOf(selected);
    const step =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? -1
          : null;
    if (step === null) return;
    e.preventDefault();
    const id = CLASS_ORDER[(i + step + CLASS_ORDER.length) % CLASS_ORDER.length];
    onSelect(id);
    document.getElementById(`tab-${id}`)?.focus();
  };

  return (
    <Section
      id="conditions"
      title="Signs, symptoms and next steps"
      intro={
        <p>
          General educational information for each of the six classes.
          {sampleClass
            ? " The demonstration's sample class is selected below; a synthetic result says nothing about your own skin."
            : " Select a class below to view its signs and guidance."}
        </p>
      }
    >
      <div className="border-2 border-forest bg-paper">
        {/* 6-cell horizontal ruled tab strip */}
        <div
          role="tablist"
          aria-orientation="horizontal"
          aria-label="Conditions"
          onKeyDown={onKey}
          className="grid grid-cols-2 border-b-2 border-forest sm:grid-cols-3 lg:grid-cols-6"
        >
          {CLASS_ORDER.map((id, idx) => {
            const active = id === selected;
            const label =
              CONDITIONS[id].shortName === "Healthy" ? "Healthy skin" : CONDITIONS[id].shortName;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-selected={active}
                aria-controls="condition-panel"
                tabIndex={active ? 0 : -1}
                onClick={() => onSelect(id)}
                className={`flex min-h-13 items-center justify-center gap-2 border-b border-r border-rule px-3 py-2.5 text-center text-[0.98rem] transition-colors duration-150 focus-visible:relative focus-visible:z-10 lg:border-b-0 ${
                  idx % 2 === 1 ? "max-sm:border-r-0" : ""
                } ${idx % 3 === 2 ? "sm:max-lg:border-r-0" : ""} ${
                  idx === CLASS_ORDER.length - 1 ? "lg:border-r-0" : ""
                } ${idx >= CLASS_ORDER.length - 2 ? "max-sm:border-b-0" : ""} ${
                  idx >= CLASS_ORDER.length - 3 ? "sm:max-lg:border-b-0" : ""
                } ${
                  active
                    ? "bg-sage font-semibold text-forest-deep"
                    : "bg-paper text-ink hover:bg-sage-soft"
                }`}
              >
                <span>{label}</span>
                {id === sampleClass && (
                  <span className="shrink-0 rounded-[3px] border border-forest px-1.5 py-0.5 text-[11.5px] font-semibold leading-none text-forest">
                    Sample
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div id="condition-panel" role="tabpanel" aria-labelledby={`tab-${selected}`}>
          <div className="border-b-2 border-forest px-5 py-6 md:px-8 md:py-7">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-serif text-[clamp(1.65rem,2.8vw,2.2rem)] font-semibold leading-tight text-forest">
                {c.name}
              </h3>
              {selected === sampleClass && (
                <span className="rounded-[3px] border border-forest bg-sage px-2 py-0.5 text-[12.5px] font-semibold text-forest-deep">
                  Sample class
                </span>
              )}
            </div>
            <p className="mt-3 text-[1.05rem] leading-relaxed text-ink/85 md:text-[1.08rem]">
              {c.overview}
            </p>
          </div>

          <div className="grid md:grid-cols-3">
            <div className="p-5 md:p-7">
              <InfoList title="Common signs and symptoms" items={c.signs} />
            </div>
            <div className="border-t border-rule p-5 md:border-l md:border-t-0 md:p-7">
              <InfoList title="General next steps" items={c.nextSteps} />
            </div>
            <div className="border-t-2 border-forest bg-sage-soft p-5 md:border-l-2 md:border-t-0 md:p-7">
              <InfoList title="When to seek professional assessment" items={c.whenToSeekCare} />
            </div>
          </div>
        </div>
      </div>

      <p className="mt-6 border-2 border-forest bg-ivory px-5 py-4 font-serif text-[1.08rem] leading-relaxed md:px-7 md:text-[1.2rem]">
        <b className="font-semibold text-forest">Disclaimer.</b> This demonstration is intended for
        academic and educational purposes only. It does not provide medical diagnosis or replace
        professional medical consultation.
      </p>
    </Section>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-serif text-[1.18rem] font-semibold leading-snug text-forest-deep">
        {title}
      </h4>
      <BulletList
        items={items}
        className="mt-4 space-y-2.5"
        itemClassName="text-[0.98rem] leading-relaxed text-ink/90"
      />
    </div>
  );
}
