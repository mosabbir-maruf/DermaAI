import type { ReactNode } from "react";
import { CONDITIONS } from "../data/classes";

/** Pure CSS directional connector: horizontal on lg+, downward when stacked. */
function FlowArrow({ direction = "right" }: { direction?: "right" | "down" }) {
  if (direction === "down") {
    return (
      <div className="flex items-center justify-center py-2" aria-hidden="true">
        <span className="flex flex-col items-center">
          <span className="block h-5 w-[2px] bg-forest" />
          <span className="block h-0 w-0 border-x-[6px] border-t-[9px] border-x-transparent border-t-forest" />
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-2 lg:px-1.5 lg:py-0" aria-hidden="true">
      <span className="flex flex-col items-center lg:flex-row">
        <span className="block h-5 w-[2px] bg-forest lg:h-[2px] lg:w-5" />
        <span className="block h-0 w-0 border-x-[6px] border-t-[9px] border-x-transparent border-t-forest lg:border-x-0 lg:border-y-[6px] lg:border-l-[9px] lg:border-t-[6px] lg:border-y-transparent lg:border-l-forest lg:border-t-transparent" />
      </span>
    </div>
  );
}

/** Pure CSS mini arrow between inline sub-steps. */
function MiniArrow({ vertical }: { vertical?: boolean }) {
  if (vertical) {
    return (
      <span className="flex flex-col items-center py-0.5" aria-hidden="true">
        <span className="block h-2.5 w-[1.5px] bg-forest" />
        <span className="block h-0 w-0 border-x-[4px] border-t-[6px] border-x-transparent border-t-forest" />
      </span>
    );
  }
  return (
    <span className="flex items-center" aria-hidden="true">
      <span className="block h-[1.5px] w-3 bg-forest" />
      <span className="block h-0 w-0 border-y-[4px] border-l-[6px] border-y-transparent border-l-forest" />
    </span>
  );
}

/** Pure CSS ⊕ summation / feature fusion node. */
function PlusNode({ small }: { small?: boolean }) {
  const box = small ? "h-6 w-6" : "h-9 w-9";
  const bar = small ? "w-3.5" : "w-5";
  const vbar = small ? "h-3.5" : "h-5";
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full border-2 border-forest bg-paper ${box}`}
      aria-label="Feature combination"
    >
      <span className={`block h-[2px] bg-forest ${bar}`} aria-hidden="true" />
      <span className={`absolute block w-[2px] bg-forest ${vbar}`} aria-hidden="true" />
    </span>
  );
}

function StageBand({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border border-rule bg-ivory/60 p-3 md:p-4">
      <p className="mb-3 font-serif text-[0.95rem] font-semibold text-forest">{label}</p>
      {children}
    </div>
  );
}

const PREPROCESSING_STEPS = [
  "Resize",
  "Word and Artifacts Remove",
  "CLAHE",
  "Normalization",
  "Augmentation",
];

const CANDIDATE_MODELS = [
  "InceptionV3",
  "MobileNetV2",
  "Xception",
  "ConvNeXtTiny",
  "DenseNet201",
  "ResNet50",
  "ResNet101",
];

const RESULT_ITEMS = ["Accuracy Curve", "Loss Curve", "ROC Curve", "Confusion Matrix"];

const LAYER_LEGEND = [
  { label: "Concatenation Layer", swatch: "bg-sage border-2 border-forest" },
  { label: "Hybrid Classification Head", swatch: "bg-forest border-2 border-forest" },
  { label: "Dense Layer + ReLU", swatch: "bg-forest/55 border border-forest" },
  { label: "Batch Norm", swatch: "bg-sage-soft border border-forest" },
  { label: "Dropout", swatch: "bg-ivory border border-dashed border-forest" },
];

export default function MethodologyOverviewFigure() {
  const base = import.meta.env.BASE_URL;

  return (
    <div
      className="space-y-2 text-ink"
      role="group"
      aria-label="Sequential thesis methodology diagram: stage 1 data preparation, stage 2 model selection and hybrid fusion with Vision Transformer, stage 3 proposed Tri-Sight Hybrid Model, classifier output, and result analysis"
    >
      <StageBand label="Stage 1. Data preparation">
        <div className="grid items-stretch lg:grid-cols-[minmax(0,0.95fr)_auto_minmax(0,1.75fr)_auto_minmax(0,1.05fr)]">
          <div className="flex flex-col justify-between border-2 border-forest bg-paper p-4">
            <p className="text-center font-serif text-[1.15rem] font-semibold text-forest">
              Dataset
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <img
                src={`${base}images/dataset/hfmd.jpg`}
                alt={`Sample lesion photograph (${CONDITIONS.hfmd.shortName})`}
                width={160}
                height={160}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full border border-forest/40 object-cover"
              />
              <img
                src={`${base}images/dataset/cowpox.jpg`}
                alt={`Sample lesion photograph (${CONDITIONS.cowpox.shortName})`}
                width={160}
                height={160}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full border border-forest/40 object-cover"
              />
            </div>
            <p className="mt-2.5 text-center text-[12.5px] text-muted">MCVSLD (6 classes)</p>
          </div>

          <FlowArrow direction="right" />

          <div className="flex flex-col justify-between border-2 border-forest bg-sage-soft p-4">
            <p className="text-center font-serif text-[1.15rem] font-semibold text-forest">
              Image Preprocessing
            </p>
            <ol className="mt-3 flex flex-col items-center gap-1 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-1.5">
              {PREPROCESSING_STEPS.map((step, idx) => (
                <li key={step} className="flex flex-col items-center sm:flex-row sm:gap-1.5">
                  <span className="border border-forest/50 bg-paper px-2.5 py-1.5 text-center text-[13px] font-medium leading-tight text-forest-deep">
                    {step}
                  </span>
                  {idx < PREPROCESSING_STEPS.length - 1 && (
                    <>
                      <span className="sm:hidden">
                        <MiniArrow vertical />
                      </span>
                      <span className="hidden sm:inline-flex">
                        <MiniArrow />
                      </span>
                    </>
                  )}
                </li>
              ))}
            </ol>
            <p className="mt-2.5 text-center text-[12.5px] text-muted">
              Standardized 224 × 224 RGB input
            </p>
          </div>

          <FlowArrow direction="right" />

          <div className="flex flex-col justify-between border-2 border-forest bg-paper p-4">
            <p className="text-center font-serif text-[1.15rem] font-semibold text-forest">
              Data Splitting
            </p>
            <div className="mt-3 flex items-center justify-center gap-4">
              <div
                className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-full border-2 border-forest"
                style={{
                  background: "conic-gradient(#245c4a 0% 70%, #dce8df 70% 90%, #5f6e65 90% 100%)",
                }}
                aria-hidden="true"
              />
              <ul className="space-y-1 text-[13px] tabular-nums">
                <li className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 border border-forest bg-forest"
                    aria-hidden="true"
                  />
                  <span>
                    Train <b className="font-semibold text-forest-deep">70%</b>
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 border border-forest bg-sage"
                    aria-hidden="true"
                  />
                  <span>
                    Validation <b className="font-semibold text-forest-deep">20%</b>
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 border border-forest bg-muted"
                    aria-hidden="true"
                  />
                  <span>
                    Test <b className="font-semibold text-forest-deep">10%</b>
                  </span>
                </li>
              </ul>
            </div>
            <p className="mt-2.5 text-center text-[12.5px] text-muted">Stratified split</p>
          </div>
        </div>
      </StageBand>

      <FlowArrow direction="down" />

      <StageBand label="Stage 2. Backbone selection and hybrid branch fusion">
        <div className="grid items-stretch lg:grid-cols-[minmax(0,1.25fr)_auto_minmax(0,1.5fr)_auto_minmax(0,0.9fr)]">
          <div className="flex flex-col justify-between border-2 border-forest bg-sage-soft p-4">
            <p className="text-center font-serif text-[1.15rem] font-semibold text-forest">
              Transfer Learning Model
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-1.5 text-center text-[13px]">
              {CANDIDATE_MODELS.map((m, i) => (
                <li
                  key={m}
                  className={`border border-forest/45 bg-paper px-2 py-1.5 font-medium text-forest-deep ${
                    i === CANDIDATE_MODELS.length - 1 ? "col-span-2 mx-auto w-1/2" : ""
                  }`}
                >
                  {m}
                </li>
              ))}
            </ul>
          </div>

          <FlowArrow direction="right" />

          <div className="flex flex-col justify-between gap-3 border-2 border-forest bg-sage-soft p-4">
            <p className="text-center font-serif text-[1.15rem] font-semibold text-forest">
              Hybrid Transfer Learning
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="flex items-center gap-2" aria-hidden="true">
                <div className="flex flex-col gap-1.5">
                  {[0, 1, 2].map((n) => (
                    <span
                      key={n}
                      className="block h-3 w-3 rounded-full border-2 border-forest bg-paper"
                    />
                  ))}
                </div>
                <MiniArrow />
                <div className="flex flex-col gap-1.5">
                  {[0, 1, 2].map((n) => (
                    <span
                      key={n}
                      className="block h-3 w-3 rounded-full border-2 border-forest bg-sage"
                    />
                  ))}
                </div>
                <MiniArrow />
                <PlusNode small />
                <MiniArrow />
              </div>

              <div className="border-2 border-forest bg-sage px-3.5 py-2 text-center">
                <p className="text-[12.5px] font-semibold text-forest">Best Model</p>
                <p className="mt-0.5 font-serif text-[0.98rem] font-semibold leading-snug text-forest-deep">
                  DenseNet201 + MobileNetV2
                </p>
              </div>
            </div>
          </div>

          <FlowArrow direction="right" />

          <div className="flex flex-col items-center justify-center gap-2.5 border-2 border-forest bg-paper p-4">
            <div className="w-full border-2 border-forest bg-forest px-3 py-3 text-center text-ivory">
              <p className="font-serif text-[1.1rem] font-semibold leading-tight">
                Vision Transformer
              </p>
              <p className="mt-1 border-t border-ivory/30 pt-1 text-[12.5px] text-sage">ViT-B/16</p>
            </div>
            <MiniArrow vertical />
            <div className="flex items-center gap-2">
              <PlusNode />
              <span className="text-[12.5px] font-medium text-muted">Branch fusion</span>
            </div>
          </div>
        </div>
      </StageBand>

      <FlowArrow direction="down" />

      <StageBand label="Stage 3. Proposed model, classification and evaluation">
        <div className="grid items-stretch lg:grid-cols-[minmax(0,1.95fr)_auto_minmax(0,0.85fr)_auto_minmax(0,0.95fr)]">
          <div className="flex flex-col justify-between border-2 border-forest bg-sage-soft p-4">
            <p className="text-center font-serif text-[1.15rem] font-semibold text-forest">
              Proposed Model (Tri-Sight Hybrid Model)
            </p>

            <div className="mt-3 border border-forest/50 bg-paper p-3">
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <span
                  title="Concatenation Layer"
                  className="h-14 w-3.5 border-2 border-forest bg-sage"
                />
                <MiniArrow />
                <span
                  title="Hybrid Classification Head"
                  className="h-14 w-3.5 border-2 border-forest bg-forest"
                />
                {[0, 1, 2].map((block) => (
                  <span key={block} className="flex items-center gap-1">
                    <MiniArrow />
                    <span className="flex items-center gap-0.5">
                      <span
                        title="Dense Layer + ReLU"
                        className="h-12 w-2.5 border border-forest bg-forest/55"
                      />
                      <span
                        title="Batch Norm"
                        className="h-12 w-2.5 border border-forest bg-sage-soft"
                      />
                      <span
                        title="Dropout"
                        className="h-12 w-2.5 border border-dashed border-forest bg-ivory"
                      />
                    </span>
                  </span>
                ))}
                <MiniArrow />
                <span
                  title="Concatenation Layer"
                  className="h-14 w-3.5 border-2 border-forest bg-sage"
                />
              </div>

              <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1.5 border-t border-rule pt-2.5 text-[12px] text-ink/90">
                {LAYER_LEGEND.map((item) => (
                  <li key={item.label} className="flex items-center gap-1.5">
                    <span
                      className={`inline-block h-3 w-3 shrink-0 ${item.swatch}`}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <FlowArrow direction="right" />

          <div className="flex flex-col justify-between border-2 border-forest bg-paper p-4 text-center">
            <p className="font-serif text-[1.15rem] font-semibold text-forest">Classifier</p>
            <div className="mt-3 flex flex-col items-center gap-2">
              <div>
                <img
                  src={`${base}images/dataset/monkeypox.jpg`}
                  alt={`Classified example: ${CONDITIONS.monkeypox.shortName}`}
                  width={96}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto h-14 w-14 border border-forest/40 object-cover"
                />
                <p className="mt-1 text-[12.5px] font-semibold text-forest-deep">Monkeypox</p>
              </div>
              <div className="flex flex-col gap-1" aria-hidden="true">
                <span className="block h-1 w-1 rounded-full bg-forest" />
                <span className="block h-1 w-1 rounded-full bg-forest" />
                <span className="block h-1 w-1 rounded-full bg-forest" />
              </div>
              <div>
                <img
                  src={`${base}images/dataset/chickenpox.jpg`}
                  alt={`Classified example: ${CONDITIONS.chickenpox.shortName}`}
                  width={96}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto h-14 w-14 border border-forest/40 object-cover"
                />
                <p className="mt-1 text-[12.5px] font-semibold text-forest-deep">Chickenpox</p>
              </div>
            </div>
          </div>

          <FlowArrow direction="right" />

          <div className="flex flex-col justify-between border-2 border-forest bg-paper p-4">
            <p className="text-center font-serif text-[1.15rem] font-semibold text-forest">
              Result Analysis
            </p>
            <ul className="mt-3 divide-y divide-rule border-y border-rule text-[13.5px]">
              {RESULT_ITEMS.map((item) => (
                <li key={item} className="py-2 font-medium text-ink/90">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-2.5 text-center text-[12.5px] text-muted">Test evaluation</p>
          </div>
        </div>
      </StageBand>
    </div>
  );
}
