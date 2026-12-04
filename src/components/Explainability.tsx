import Section from "./Section";
import { GRADCAM_EXAMPLES } from "../data/results";

export default function Explainability() {
  return (
    <Section
      id="explainability"
      collapsible
      summary="How the CNN branches highlight the lesion regions behind a prediction"
      title="Grad-CAM explainability"
      tone="paper"
      intro={
        <p>
          Grad-CAM highlights the image regions that most influenced a CNN branch's prediction. The
          example below is a recorded evaluation output; the demonstration overlay at the top of the
          page uses browser pixel contrast only, not model Grad-CAM.
        </p>
      }
    >
      {GRADCAM_EXAMPLES.map((ex) => (
        <figure key={ex.originalSrc} className="border-2 border-forest bg-paper">
          <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.15fr)]">
            {[
              {
                src: ex.originalSrc,
                label: "Original image",
                alt: "Skin image used for the Grad-CAM example",
              },
              {
                src: ex.heatmapSrc,
                label: "Grad-CAM heatmap",
                alt: "Grad-CAM heatmap over the same skin image",
              },
            ].map((img, i) => (
              <div
                key={img.src}
                className={`p-4 md:p-5 ${i === 1 ? "border-t border-rule md:border-l md:border-t-0" : ""}`}
              >
                <img
                  src={`${import.meta.env.BASE_URL}${img.src}`}
                  alt={img.alt}
                  width={336}
                  height={336}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full border border-forest/30 object-cover"
                />
                <p className="mt-2 text-[14px] font-semibold text-forest">{img.label}</p>
              </div>
            ))}
            <figcaption className="flex flex-col justify-between border-t-2 border-forest p-5 md:border-l-2 md:border-t-0 md:p-7">
              <div>
                <p className="font-serif text-[1.35rem] font-semibold text-forest-deep">
                  {ex.title}
                </p>
                <p className="text-[15px] text-muted">{ex.source}</p>
                <p className="mt-4 text-[1.05rem] leading-relaxed text-ink/85">{ex.note}</p>
              </div>
              <div className="mt-6 border-t border-rule pt-4">
                <p className="text-[14px] font-semibold text-forest-deep">Colour scale</p>
                <div
                  className="mt-2 h-2.5 w-full max-w-[16rem]"
                  style={{
                    background:
                      "linear-gradient(to right, #3b1f7a, #2f6fb0, #3fae8c, #e6d64a, #e05a2b, #b3121b)",
                  }}
                  aria-hidden="true"
                />
                <div className="mt-1 flex max-w-[16rem] justify-between text-[13px] text-muted">
                  <span>Low influence</span>
                  <span>High influence</span>
                </div>
              </div>
            </figcaption>
          </div>
        </figure>
      ))}
    </Section>
  );
}
