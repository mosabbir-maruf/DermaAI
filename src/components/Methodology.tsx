import Section, { SubsectionHeader } from "./Section";
import MethodologyOverviewFigure from "./MethodologyOverviewFigure";
import { CONDITIONS } from "../data/classes";
import { DATASET, DATASET_MAX_COUNT } from "../data/dataset";

const NOTES = [
  {
    term: "CBAM attention",
    text: "The Convolutional Block Attention Module reweights CNN feature maps first by channel and then by location, so each network concentrates on the most informative parts of a lesion.",
  },
  {
    term: "Vision Transformer",
    text: "ViT-B/16 cuts the image into 16 × 16 pixel patches and applies self-attention across all of them, relating regions that are far apart on the skin.",
  },
  {
    term: "Training",
    text: "Each model was trained with the Adam optimiser and cross-entropy loss for 10 epochs per fold, using stratified 5-fold cross-validation of the individual models.",
  },
  {
    term: "Decision-level fusion",
    text: "Four fusion strategies were compared. Soft voting averages the class probabilities of the three branches, and the class with the highest average is the prediction.",
  },
  {
    term: "Test-time augmentation",
    text: "At inference, each prediction is also averaged over transformed copies of the same image, which makes it more stable.",
  },
];

export default function Methodology() {
  return (
    <Section
      id="methodology"
      collapsible
      summary="MCVSLD dataset of 9,060 images, preprocessing pipeline, and hybrid fusion"
      title="Methodology"
      tone="paper"
      intro={
        <p>
          Two attention-enhanced CNNs (DenseNet201 + CBAM and MobileNetV2 + CBAM) capture local
          lesion texture, while ViT-B/16 captures global spatial context. Their probabilities are
          averaged at the decision level by soft voting.
        </p>
      }
    >
      <div className="mb-14">
        <SubsectionHeader
          title="Dataset"
          marginClass="mb-4"
          subtitle={
            <>
              {DATASET.name}, {DATASET.source}.{" "}
              <b className="font-semibold text-forest-deep">{DATASET.total.toLocaleString("en")}</b>{" "}
              original images in six classes
            </>
          }
        />
        <ul className="grid grid-cols-2 border-l-2 border-t-2 border-forest bg-paper sm:grid-cols-3 xl:grid-cols-6">
          {DATASET.classes.map((c) => (
            <li key={c.id} className="border-b-2 border-r-2 border-forest p-3">
              <img
                src={`${import.meta.env.BASE_URL}${c.image}`}
                alt={`Dataset sample labelled ${CONDITIONS[c.id].name}`}
                width={224}
                height={224}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full object-cover"
              />
              <p className="mt-2.5 font-serif text-[1.1rem] font-semibold leading-tight text-forest-deep">
                {c.id === "healthy" ? "Healthy skin" : CONDITIONS[c.id].shortName}
              </p>
              <p className="text-[15px] tabular-nums text-ink/80">
                {c.count.toLocaleString("en")} images
              </p>
              <span className="mt-1.5 block h-[5px] bg-sage-soft" aria-hidden="true">
                <span
                  className="block h-full bg-forest"
                  style={{ width: `${(c.count / DATASET_MAX_COUNT) * 100}%` }}
                />
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[14px] text-muted">
          Images are resized to {DATASET.inputSize} before entering the three branches. Class sizes
          are unequal; monkeypox is the largest class and measles the smallest.
        </p>
      </div>

      <div className="mt-14">
        <SubsectionHeader
          title="Model pipeline"
          marginClass="mb-4"
          subtitle="Sequential workflow from image preparation to classification and evaluation"
        />
        <div className="border-2 border-forest bg-paper p-3 md:p-6">
          <MethodologyOverviewFigure />
        </div>
      </div>

      <dl className="mt-14 grid border-2 border-forest md:grid-cols-[16rem_minmax(0,1fr)]">
        {NOTES.map((n, i) => (
          <div key={n.term} className="contents">
            <dt
              className={`bg-sage-soft px-5 pt-4 font-serif text-[1.2rem] font-semibold text-forest md:border-r-2 md:border-forest md:py-4 ${
                i > 0 ? "border-t border-rule" : ""
              }`}
            >
              {n.term}
            </dt>
            <dd
              className={`bg-paper px-5 pb-4 pt-1 text-[1.05rem] leading-relaxed md:py-4 ${i > 0 ? "md:border-t md:border-rule" : ""}`}
            >
              {n.text}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
