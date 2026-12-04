import { useState, type ReactNode } from "react";
import BulletList from "./BulletList";
import Section, { SubsectionHeader } from "./Section";
import { CONDITIONS, type ClassId } from "../data/classes";
import {
  ABLATION,
  ACCURACY_TABLE,
  BACKGROUND_STUDIES,
  CONFUSION_MATRIX,
  FUTURE_WORK,
  HEADLINE,
  LIMITATIONS,
} from "../data/results";

const ABBR: Record<ClassId, string> = {
  chickenpox: "CP",
  cowpox: "CW",
  hfmd: "HF",
  healthy: "HS",
  measles: "MS",
  monkeypox: "MP",
};

const SHORT_LABEL: Record<ClassId, string> = {
  chickenpox: "Chickenpox",
  cowpox: "Cowpox",
  hfmd: "HFMD",
  healthy: "Healthy",
  measles: "Measles",
  monkeypox: "Monkeypox",
};

const ABLATION_GAIN = (ABLATION.withCbam - ABLATION.withoutCbam).toFixed(2);

const MATRIX_ROWS = CONFUSION_MATRIX.rows.map((row, r) => {
  const total = row.reduce((a, b) => a + b, 0);
  const id = CONFUSION_MATRIX.labels[r];
  return {
    id,
    row,
    total,
    recall: (row[r] / total) * 100,
  };
});

/** A column head: the full label, or [full, short] where the short form shows on phones. */
type Head = string | [string, string];

function Sheet({
  title,
  subtitle,
  head,
  textCols = [0],
  children,
}: {
  title: string;
  subtitle?: ReactNode;
  head: Head[];
  /** Column indexes holding text (left-aligned); the rest are right-aligned figures. */
  textCols?: number[];
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col">
      <SubsectionHeader title={title} subtitle={subtitle} />
      <div className="flex-1 overflow-x-auto border-2 border-forest bg-paper">
        <table className="w-full border-collapse text-left text-[14.5px] md:text-[1rem]">
          <thead>
            <tr className="border-b-2 border-forest bg-sage-soft text-forest">
              {head.map((h, i) => {
                const [full, short] = typeof h === "string" ? [h, h] : h;
                return (
                  <th
                    key={full}
                    scope="col"
                    className={`px-3 py-3 text-[13px] font-bold leading-tight md:px-4 md:text-[14.5px] ${
                      i === 0 ? "" : "border-l border-rule"
                    } ${textCols.includes(i) ? "" : "text-right"}`}
                  >
                    {short === full ? (
                      full
                    ) : (
                      <>
                        <span aria-hidden="true" className="sm:hidden">
                          {short}
                        </span>
                        <span className="max-sm:sr-only">{full}</span>
                      </>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}

const td = "border-l border-rule px-3 py-3 text-right tabular-nums md:px-4 md:py-3.5";

export default function Results() {
  return (
    <Section
      id="results"
      collapsible
      summary="97.97% test accuracy and 97.53% macro F1, with model comparisons and confusion matrix"
      title="Reported results"
      intro={
        <p>
          Test-set evaluation metrics and confusion matrix reported for the final model, separate
          from the synthetic demonstration sheet at the top of the page.
        </p>
      }
    >
      {/* Band 1: Final model headline scorecard */}
      <div>
        <SubsectionHeader title="Final model performance" subtitle={HEADLINE.bestConfiguration} />

        <div className="border-2 border-forest bg-paper">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b-2 border-forest bg-sage-soft px-4 py-3 md:px-6">
            <p className="font-serif text-[1.08rem] font-semibold text-forest-deep">
              DenseNet201 + CBAM, MobileNetV2 + CBAM and ViT-B/16
            </p>
            <p className="text-[14px] text-muted">
              Evaluated on {HEADLINE.testImages.toLocaleString("en")} test images
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4">
            <div className="border-b border-r border-rule bg-sage px-4 py-5 md:px-6 lg:border-b-0 lg:border-r-2 lg:border-r-forest">
              <p className="text-[13.5px] font-semibold text-forest-deep">Test accuracy</p>
              <p className="mt-1 font-serif text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-none tabular-nums text-forest-deep">
                {HEADLINE.bestAccuracy.toFixed(2)}%
              </p>
              <p className="mt-2 text-[13.5px] text-forest-deep/85">
                {HEADLINE.correct.toLocaleString("en")} of{" "}
                {HEADLINE.testImages.toLocaleString("en")} correct
              </p>
            </div>

            <div className="border-b border-rule px-4 py-5 md:px-6 lg:border-b-0 lg:border-r">
              <p className="text-[13.5px] font-semibold text-muted">Weighted precision</p>
              <p className="mt-1 font-serif text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-none tabular-nums text-ink">
                {HEADLINE.weightedPrecision.toFixed(2)}%
              </p>
              <p className="mt-2 text-[13.5px] text-muted">Support-weighted average</p>
            </div>

            <div className="border-r border-rule px-4 py-5 md:px-6">
              <p className="text-[13.5px] font-semibold text-muted">Weighted F1-score</p>
              <p className="mt-1 font-serif text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-none tabular-nums text-ink">
                {HEADLINE.weightedF1.toFixed(2)}%
              </p>
              <p className="mt-2 text-[13.5px] text-muted">Across 6 classes</p>
            </div>

            <div className="px-4 py-5 md:px-6">
              <p className="text-[13.5px] font-semibold text-muted">Macro F1-score</p>
              <p className="mt-1 font-serif text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-none tabular-nums text-ink">
                {HEADLINE.macroF1.toFixed(2)}%
              </p>
              <p className="mt-2 text-[13.5px] text-muted">Unweighted class mean</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-rule bg-ivory px-4 py-3 text-[14.5px] md:px-6">
            <p>
              Gain over CNN-only soft voting:{" "}
              <b className="font-semibold text-forest-deep">
                +{HEADLINE.gainOverCnnOnly.toFixed(2)} percentage points
              </b>
            </p>
            <p>
              ViT-B/16 5-fold cross-validation:{" "}
              <b className="font-semibold text-forest-deep">{HEADLINE.vitCrossValidation}</b>
            </p>
          </div>
        </div>
      </div>

      {/* Band 2: Model comparison & Confusion matrix side by side */}
      <div className="mt-12 grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] [&>*]:min-w-0">
        <Sheet
          title="Model and fusion comparison"
          subtitle="Test accuracy across single branches and ensembles"
          textCols={[0, 1]}
          head={["Configuration", "Type", ["Accuracy", "Acc."]]}
        >
          {ACCURACY_TABLE.map((r, i) => (
            <tr
              key={r.name}
              className={
                r.final
                  ? "border-t-2 border-forest bg-sage"
                  : i === 3
                    ? "border-t-2 border-forest"
                    : "border-t border-rule"
              }
            >
              <th
                scope="row"
                className={`px-3 py-3 md:px-4 ${r.final ? "font-bold text-forest-deep" : "font-normal"}`}
              >
                {r.name}
              </th>
              <td className="border-l border-rule px-3 py-3 text-[13.5px] text-muted md:px-4">
                {r.family}
              </td>
              <td className={`${td} ${r.final ? "font-bold text-forest-deep" : "font-medium"}`}>
                {r.accuracy.toFixed(2)}%
              </td>
            </tr>
          ))}
        </Sheet>

        <ConfusionMatrix />
      </div>

      {/* Band 3: CBAM ablation & Earlier studies side by side */}
      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.45fr)] [&>*]:min-w-0">
        <Sheet
          title="CBAM ablation"
          subtitle={`+${ABLATION_GAIN}% gain on DenseNet201`}
          head={["Model", ["Test accuracy", "Acc."]]}
        >
          <tr className="border-t border-rule">
            <th scope="row" className="px-3 py-3 font-normal md:px-4">
              DenseNet201 without CBAM
            </th>
            <td className={td}>{ABLATION.withoutCbam.toFixed(2)}%</td>
          </tr>
          <tr className="border-t-2 border-forest bg-sage">
            <th scope="row" className="px-3 py-3 font-semibold text-forest-deep md:px-4">
              DenseNet201 + CBAM
            </th>
            <td className={`${td} font-bold text-forest-deep`}>{ABLATION.withCbam.toFixed(2)}%</td>
          </tr>
        </Sheet>

        <Sheet
          title="Earlier studies"
          subtitle="Different datasets and class sets; context only"
          textCols={[0, 1]}
          head={["Study", "Approach", ["Accuracy", "Acc."]]}
        >
          {BACKGROUND_STUDIES.map((r) => (
            <tr key={r.study} className="border-t border-rule">
              <th scope="row" className="px-3 py-3 font-normal md:px-4">
                {r.study}
              </th>
              <td className="border-l border-rule px-3 py-3 md:px-4">{r.approach}</td>
              <td className={td}>{r.accuracy.toFixed(2)}%</td>
            </tr>
          ))}
        </Sheet>
      </div>

      {/* Band 4: Limitations & Future work */}
      <div className="mt-12 grid border-2 border-forest bg-paper md:grid-cols-2">
        <div className="p-5 md:border-r-2 md:border-forest md:p-7">
          <h4 className="font-serif text-[1.35rem] font-semibold text-forest">Limitations</h4>
          <BulletList items={LIMITATIONS} />
        </div>
        <div className="border-t-2 border-forest p-5 md:border-t-0 md:p-7">
          <h4 className="font-serif text-[1.35rem] font-semibold text-forest">Future work</h4>
          <BulletList items={FUTURE_WORK} />
        </div>
      </div>
    </Section>
  );
}

function ConfusionMatrix() {
  const { labels } = CONFUSION_MATRIX;
  const [hoverRow, setHoverRow] = useState<number | null>(null);

  return (
    <figure className="flex flex-col">
      <SubsectionHeader
        title="Confusion matrix"
        subtitle="1,134 test images with row recall at right"
      />

      <div className="flex flex-1 flex-col justify-between border-2 border-forest bg-paper p-3 md:p-5">
        <div className="overflow-x-auto">
          <p className="mb-2 text-center text-[13.5px] font-semibold text-forest">
            Predicted class
          </p>
          <table className="w-full border-collapse">
            <caption className="sr-only">
              Confusion matrix. Rows are the true class, columns the predicted class, and the final
              column shows per-class recall.
            </caption>
            <thead>
              <tr>
                <th
                  scope="col"
                  className="pb-2 pr-2 text-left text-[12.5px] font-semibold text-forest"
                >
                  True \ Pred
                </th>
                {labels.map((l) => (
                  <th
                    key={l}
                    scope="col"
                    className="pb-2 text-center text-[12px] font-semibold text-muted md:text-[12.5px]"
                  >
                    <abbr title={CONDITIONS[l].name} className="no-underline">
                      {ABBR[l]}
                    </abbr>
                  </th>
                ))}
                <th
                  scope="col"
                  className="pb-2 pl-2 text-right text-[12px] font-semibold text-forest md:text-[12.5px]"
                >
                  Recall
                </th>
              </tr>
            </thead>
            <tbody>
              {MATRIX_ROWS.map(({ id, row, total, recall }, r) => {
                const isRowActive = hoverRow === r;
                return (
                  <tr
                    key={id}
                    onMouseEnter={() => setHoverRow(r)}
                    onMouseLeave={() => setHoverRow(null)}
                  >
                    <th
                      scope="row"
                      className={`whitespace-nowrap px-1.5 pr-2 text-left text-[12.5px] transition-colors md:text-[13.5px] ${
                        isRowActive
                          ? "bg-sage font-semibold text-forest-deep"
                          : "font-medium text-ink"
                      }`}
                    >
                      <span className="sm:hidden">{ABBR[id]}</span>
                      <span className="hidden sm:inline">{SHORT_LABEL[id]}</span>
                    </th>
                    {row.map((v, c) => {
                      const t = v / total;
                      return (
                        <td
                          key={c}
                          className="h-9 min-w-[2.4rem] border border-rule text-center text-[12.5px] tabular-nums md:h-10 md:text-[13.5px]"
                          style={{
                            backgroundColor:
                              v === 0 ? undefined : `rgba(36,92,74,${0.06 + t * 0.9})`,
                            color: t > 0.5 ? "#F8F8F3" : v === 0 ? "#9aa69f" : "#252B27",
                            fontWeight: r === c ? 700 : 400,
                          }}
                        >
                          {v}
                        </td>
                      );
                    })}
                    <td
                      className={`whitespace-nowrap border border-l-2 border-rule border-l-forest px-2 text-right text-[12.5px] font-semibold tabular-nums text-forest-deep transition-colors md:text-[13.5px] ${
                        isRowActive ? "bg-sage" : "bg-sage-soft"
                      }`}
                    >
                      {recall.toFixed(1)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <figcaption className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-rule pt-3 text-[12.5px] text-muted">
          {labels.map((l) => (
            <span key={l}>
              <b className="mr-1 font-semibold text-ink">{ABBR[l]}</b>
              {SHORT_LABEL[l]}
            </span>
          ))}
        </figcaption>
      </div>
    </figure>
  );
}
