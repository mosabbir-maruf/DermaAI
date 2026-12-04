import { useEffect, useRef, useState, type DragEvent } from "react";
import { CLASS_ORDER, CONDITIONS, type ClassId } from "../data/classes";
import { DATASET } from "../data/dataset";
import { HEADLINE } from "../data/results";
import { selectProfileForFile, type SyntheticProfile } from "../data/synthetic";
import { analyzeSpecimenImage } from "../lib/saliencyOverlay";

type Phase = "empty" | "ready" | "analyzing" | "done";

interface PreparedResult {
  profile: SyntheticProfile;
  checksum: string;
  overlayUrl: string | null;
}

const ACCEPTED_TYPES = ["image/jpeg", "image/png"];
const ACCEPTED_EXT = /\.(jpe?g|png)$/i;
const MAX_BYTES = 10 * 1024 * 1024;

function createShuffledIndices(length: number, avoidIndex?: number): number[] {
  const indices = Array.from({ length }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  if (
    avoidIndex !== undefined &&
    indices.length > 1 &&
    indices[indices.length - 1] === avoidIndex
  ) {
    [indices[0], indices[indices.length - 1]] = [indices[indices.length - 1], indices[0]];
  }
  return indices;
}

function formatBytes(n: number) {
  return n < 1024 * 1024 ? `${(n / 1024).toFixed(0)} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`;
}

interface Props {
  onResult: (winner: ClassId | null) => void;
}

export default function TabulationSheet({ onResult }: Props) {
  const [phase, setPhase] = useState<Phase>("empty");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [result, setResult] = useState<PreparedResult | null>(null);
  const [showOverlay, setShowOverlay] = useState(false);
  const [runId, setRunId] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const fileTokenRef = useRef(0);
  const preparedRef = useRef<{ token: number; promise: Promise<PreparedResult> } | null>(null);
  const sampleQueueRef = useRef<number[]>([]);
  const lastSampleRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  useEffect(() => {
    return () => {
      fileTokenRef.current += 1;
    };
  }, []);

  const clearResult = () => {
    setResult(null);
    setShowOverlay(false);
    onResult(null);
  };

  const acceptFile = (f: File | undefined) => {
    if (!f) return;
    if (!ACCEPTED_TYPES.includes(f.type) && !ACCEPTED_EXT.test(f.name)) {
      setError("That file is not a JPG, JPEG or PNG image. Choose one of those formats.");
      return;
    }
    if (f.size > MAX_BYTES) {
      setError(`That image is ${formatBytes(f.size)}. Choose one under 10 MB.`);
      return;
    }
    const token = ++fileTokenRef.current;
    const objectUrl = URL.createObjectURL(f);

    // Precompute saliency analysis and synthetic profile immediately on upload so Run clicks respond with zero lag.
    preparedRef.current = {
      token,
      promise: analyzeSpecimenImage(objectUrl).then(async ({ overlayUrl, hasVisibleLesion }) => {
        const { profile, checksum } = await selectProfileForFile(f, hasVisibleLesion);
        return { profile, checksum, overlayUrl };
      }),
    };

    clearResult();
    setError(null);
    setFile(f);
    setPreviewUrl(objectUrl);
    setPhase("ready");
  };

  const useSample = async () => {
    if (sampleQueueRef.current.length === 0) {
      sampleQueueRef.current = createShuffledIndices(DATASET.classes.length, lastSampleRef.current);
    }
    const nextIdx = sampleQueueRef.current.pop()!;
    lastSampleRef.current = nextIdx;
    const sample = DATASET.classes[nextIdx];
    const filename = sample.image.split("/").pop() ?? `${sample.id}.jpg`;

    try {
      const res = await fetch(`${import.meta.env.BASE_URL}${sample.image}`);
      if (!res.ok) throw new Error("Failed to fetch sample image");
      const blob = await res.blob();
      acceptFile(new File([blob], filename, { type: blob.type || "image/jpeg" }));
    } catch {
      setError(
        "The sample photograph could not be loaded. Choose a file from your device instead.",
      );
    }
  };

  const remove = () => {
    fileTokenRef.current += 1;
    preparedRef.current = null;
    clearResult();
    setFile(null);
    setPreviewUrl(null);
    setError(null);
    setPhase("empty");
    if (inputRef.current) inputRef.current.value = "";
  };

  const openPicker = () => inputRef.current?.click();

  const run = async () => {
    const prepared = preparedRef.current;
    if (!file || !prepared || phase === "analyzing") return;

    setPhase("analyzing");
    const computed = await prepared.promise;
    if (fileTokenRef.current !== prepared.token) return;

    setResult(computed);
    setShowOverlay(false);
    setRunId((n) => n + 1);
    setPhase("done");
    onResult(computed.profile.predicted);
  };

  const dragProps = {
    onDragOver: (e: DragEvent<HTMLElement>) => {
      e.preventDefault();
      setDragging(true);
    },
    onDragLeave: () => setDragging(false),
    onDrop: (e: DragEvent<HTMLElement>) => {
      e.preventDefault();
      setDragging(false);
      acceptFile(e.dataTransfer.files?.[0]);
    },
  };

  const winner = phase === "done" ? result?.profile.predicted : undefined;
  const winnerPct = winner && result ? result.profile.probabilities[winner].toFixed(1) : undefined;

  const liveStatus =
    phase === "empty"
      ? "Load a specimen photograph to begin."
      : phase === "ready"
        ? "Specimen loaded. Run the demonstration to detect the sample condition."
        : phase === "analyzing"
          ? "Analyzing specimen photograph…"
          : `Demonstration complete. Sample ${result?.profile.index} of 6 (checksum ${result?.checksum}): ${winner ? CONDITIONS[winner].name : ""} at ${winnerPct ?? ""}%. Synthetic demonstration output.`;

  const specimenProps = {
    file,
    previewUrl,
    dragging,
    busy: phase === "analyzing",
    error,
    dragProps,
    onPick: openPicker,
    onSample: useSample,
    onRemove: remove,
    overlayUrl:
      phase === "done" && result && result.profile.predicted !== "healthy"
        ? result.overlayUrl
        : null,
    showOverlay,
    onToggleOverlay: () => setShowOverlay((s) => !s),
  };

  const runButton = (
    <button
      type="button"
      onClick={run}
      disabled={!file || phase === "analyzing"}
      className="btn-press min-h-12 w-full rounded-[4px] bg-forest px-5 whitespace-nowrap font-serif text-[1.02rem] font-semibold text-ivory hover:bg-forest-deep disabled:cursor-not-allowed disabled:bg-rule disabled:text-ivory md:w-auto md:px-6 md:text-[1.08rem]"
    >
      {phase === "analyzing"
        ? "Analyzing…"
        : phase === "done"
          ? "Run Demonstration again"
          : "Run Demonstration"}
    </button>
  );

  const specimen = <Specimen {...specimenProps} />;

  return (
    <section
      id="overview"
      aria-labelledby="page-title"
      className="mx-auto max-w-[1320px] px-5 pb-10 pt-5 md:px-10 md:pb-12 md:pt-6"
    >
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,image/jpeg,image/png"
        className="sr-only"
        aria-label="Choose a specimen photograph"
        tabIndex={-1}
        onChange={(e) => acceptFile(e.target.files?.[0])}
      />

      <header className="text-center">
        <div className="py-2 md:py-3">
          <h1
            id="page-title"
            className="mx-auto max-w-[40ch] font-serif text-[clamp(1.45rem,3vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.015em] text-forest text-balance"
          >
            Understanding Skin Conditions Through Intelligent Image Analysis
          </h1>
          <p className="mx-auto mt-3 max-w-[70ch] text-[0.98rem] leading-relaxed text-ink/80 md:text-[1.15rem]">
            An academic research prototype exploring dermatological image classification through
            hybrid convolutional and transformer-based architectures.
          </p>
        </div>
      </header>

      <div id="demo" className="mt-5 scroll-mt-24 border-2 border-forest bg-paper md:mt-6">
        <div className="grid gap-3 border-b-2 border-forest p-3 sm:grid-cols-[1fr_auto] sm:items-center sm:p-4 lg:hidden">
          <Specimen {...specimenProps} compact />
          {runButton}
        </div>

        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            Demonstration classification sheet showing detected condition and illustrative
            confidence percentages across six skin classes. All values are synthetic sample values,
            not model inference.
          </caption>
          <thead>
            <tr className="border-b-2 border-forest bg-sage-soft/50 text-forest">
              <th
                scope="col"
                className="hidden w-[17.5rem] border-r border-rule px-4 py-3.5 text-center font-semibold lg:table-cell"
              >
                Specimen
              </th>
              <th
                scope="col"
                className="border-r border-rule px-3 py-3 text-[13.5px] font-semibold md:px-5 md:py-3.5 md:text-[1.02rem]"
              >
                Condition
              </th>
              <th
                scope="col"
                className="w-[46%] border-l-2 border-forest bg-sage px-3 py-3 text-[13.5px] font-bold sm:w-[44%] md:px-5 md:py-3.5 md:text-[1.05rem]"
              >
                Confidence
              </th>
            </tr>
          </thead>
          <tbody>
            {CLASS_ORDER.map((id, r) => {
              const isWinner = id === winner;
              const pct = phase === "done" && result ? result.profile.probabilities[id] : null;
              return (
                <tr
                  key={id}
                  className={`border-b border-rule transition-colors duration-300 last:border-b-0 ${isWinner ? "bg-sage" : ""}`}
                >
                  {r === 0 && (
                    <td
                      rowSpan={CLASS_ORDER.length}
                      className="hidden border-r border-rule bg-paper p-5 align-middle lg:table-cell"
                    >
                      {specimen}
                    </td>
                  )}
                  <th
                    scope="row"
                    className="border-r border-rule px-3 py-3 text-[14px] font-normal md:px-5 md:py-3.5 md:text-[1.05rem]"
                  >
                    <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1 leading-tight">
                      <span className={isWinner ? "font-bold text-forest-deep" : ""}>
                        <span className="sm:hidden">
                          {CONDITIONS[id].shortName === "Healthy"
                            ? "Healthy skin"
                            : CONDITIONS[id].shortName}
                        </span>
                        <span className="max-sm:sr-only">{CONDITIONS[id].name}</span>
                      </span>
                      {isWinner && (
                        <span
                          key={`badge-${runId}`}
                          className="mark-in rounded-[3px] border border-forest bg-paper px-1.5 py-0.5 text-[11px] font-semibold leading-none text-forest md:text-[12px]"
                        >
                          Detected
                        </span>
                      )}
                    </span>
                  </th>
                  <td className="border-l-2 border-forest px-3 py-3 md:px-5 md:py-3.5">
                    {pct !== null ? (
                      <div key={`${runId}-${id}`} className="flex items-center gap-3 md:gap-4">
                        <span
                          className={`h-[7px] flex-1 ${isWinner ? "bg-paper/75" : "bg-sage-soft"}`}
                          aria-hidden="true"
                        >
                          <span
                            className={`bar-in block h-full ${isWinner ? "bg-forest" : "bg-forest/40"}`}
                            style={{
                              width: `${pct}%`,
                              animationDelay: `${60 + r * 35}ms`,
                            }}
                          />
                        </span>
                        <span
                          className={`mark-in w-[3.6rem] shrink-0 text-right text-[14px] tabular-nums md:w-[4rem] md:text-[1.08rem] ${
                            isWinner ? "font-bold text-forest-deep" : "font-semibold text-ink/85"
                          }`}
                          style={{ animationDelay: `${r * 35}ms` }}
                        >
                          {pct.toFixed(1)}%
                        </span>
                      </div>
                    ) : (
                      <span className="block text-right text-rule" aria-label="not yet evaluated">
                        —
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Unified action & result bar */}
        <div
          className={`flex flex-col gap-4 border-t-2 border-forest px-4 py-4 transition-colors duration-300 md:px-6 lg:flex-row lg:items-center lg:justify-between ${
            phase === "done" && result ? "bg-sage" : "bg-paper"
          }`}
        >
          <p className="sr-only" aria-live="polite">
            {liveStatus}
          </p>

          {phase === "done" && result && winnerPct ? (
            <div key={`result-${runId}`} className="mark-in min-w-0">
              <p className="text-[13px] font-medium text-forest-deep/80">
                Detected condition (synthetic) —{" "}
                <b className="font-bold text-forest-deep">{winnerPct}%</b> confidence
              </p>
              <p className="mt-0.5 font-serif text-[1.45rem] font-semibold leading-tight text-forest-deep md:text-[1.65rem]">
                {CONDITIONS[result.profile.predicted].name}
              </p>
            </div>
          ) : (
            <p className="text-[14.5px] leading-snug text-muted md:text-[1.02rem]">{liveStatus}</p>
          )}

          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:items-center">
            {phase === "done" && result && (
              <a
                href="#conditions"
                className="btn-press inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-[4px] border-2 border-forest bg-paper px-4 text-[0.95rem] font-semibold text-forest hover:bg-ivory"
              >
                Read signs and next steps
              </a>
            )}
            <div className="hidden lg:block">{runButton}</div>
          </div>
        </div>

        {/* Bottom verification & notice bar */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-rule bg-ivory px-4 py-3 text-[13.5px] md:px-6 md:text-[14.5px]">
          <p className="inline-block rounded-[4px] border-2 border-double border-forest bg-paper px-3 py-1 text-[12px] font-bold uppercase tracking-[0.04em] text-forest">
            Simulated demonstration — not actual model inference
          </p>
          <p className="text-muted">
            Reported best accuracy in thesis evaluation:{" "}
            <b className="font-bold text-forest-deep">{HEADLINE.bestAccuracy.toFixed(2)}%</b>
          </p>
        </div>
      </div>
    </section>
  );
}

interface SpecimenProps {
  file: File | null;
  previewUrl: string | null;
  dragging: boolean;
  busy: boolean;
  error: string | null;
  dragProps: Record<string, unknown>;
  onPick: () => void;
  onSample: () => void;
  onRemove: () => void;
  overlayUrl: string | null;
  showOverlay: boolean;
  onToggleOverlay: () => void;
  compact?: boolean;
}

function PreviewImage({
  previewUrl,
  overlayUrl,
  showOverlay,
}: {
  previewUrl: string;
  overlayUrl: string | null;
  showOverlay: boolean;
}) {
  return (
    <>
      <img
        src={previewUrl}
        alt="Uploaded specimen photograph"
        className="h-full w-full object-cover"
      />
      {overlayUrl && showOverlay && (
        <img
          src={overlayUrl}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
        />
      )}
    </>
  );
}

function Specimen({
  file,
  previewUrl,
  dragging,
  busy,
  error,
  dragProps,
  onPick,
  onSample,
  onRemove,
  overlayUrl,
  showOverlay,
  onToggleOverlay,
  compact,
}: SpecimenProps) {
  if (compact) {
    return (
      <div>
        <div className="flex items-center gap-3">
          {previewUrl && file ? (
            <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-forest/40">
              <PreviewImage
                previewUrl={previewUrl}
                overlayUrl={overlayUrl}
                showOverlay={showOverlay}
              />
            </div>
          ) : (
            <button
              type="button"
              onClick={onPick}
              className="flex h-20 w-20 shrink-0 items-center justify-center border-2 border-dashed border-rule bg-ivory p-1 text-center text-[13px] font-semibold leading-tight text-forest"
            >
              Add photo
            </button>
          )}
          <div className="min-w-0 text-[14.5px]">
            {previewUrl && file ? (
              <>
                <p className="truncate text-[13px] text-muted">{file.name}</p>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onPick}
                    disabled={busy}
                    className="rounded-[3px] border border-forest/60 bg-paper px-2.5 py-1 text-[13px] font-medium text-forest hover:bg-sage-soft disabled:opacity-40"
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    onClick={onRemove}
                    className="rounded-[3px] border border-forest/60 bg-paper px-2.5 py-1 text-[13px] font-medium text-forest hover:bg-sage-soft"
                  >
                    Remove
                  </button>
                  {overlayUrl && (
                    <button
                      type="button"
                      onClick={onToggleOverlay}
                      aria-pressed={showOverlay}
                      className={`rounded-[3px] border border-forest px-2.5 py-1 text-[13px] font-medium ${
                        showOverlay
                          ? "bg-sage font-semibold text-forest-deep"
                          : "bg-paper text-forest hover:bg-sage-soft"
                      }`}
                    >
                      {showOverlay ? "Hide overlay" : "Illustrative overlay"}
                    </button>
                  )}
                </div>
              </>
            ) : (
              <>
                <p className="font-serif text-[1.08rem] font-semibold text-forest">
                  Load a JPG or PNG
                </p>
                <div className="mt-1 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onPick}
                    className="rounded-[3px] border border-forest px-2.5 py-1 text-[13px] font-medium text-forest hover:bg-sage-soft"
                  >
                    Choose a file
                  </button>
                  <button
                    type="button"
                    onClick={onSample}
                    className="rounded-[3px] border border-forest/50 px-2.5 py-1 text-[13px] font-medium text-forest hover:bg-sage-soft"
                  >
                    Use the sample
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
        {overlayUrl && showOverlay && (
          <p className="mt-2 text-[12.5px] leading-snug text-muted">
            Illustrative overlay: browser pixel contrast only, not model Grad-CAM.
          </p>
        )}
        {error && (
          <p
            role="alert"
            className="mt-2 border border-[#a64b25]/50 bg-[#a64b25]/[0.06] px-3 py-2 text-[13.5px] leading-snug text-[#8a3c1c]"
          >
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto w-full">
      {previewUrl && file ? (
        <div {...dragProps}>
          <div
            className={`relative aspect-square overflow-hidden border border-forest/50 ${dragging ? "outline-[3px] outline-forest" : ""}`}
          >
            <PreviewImage
              previewUrl={previewUrl}
              overlayUrl={overlayUrl}
              showOverlay={showOverlay}
            />
            {dragging && (
              <div className="absolute inset-0 grid place-items-center bg-paper/85 p-4 text-center text-[15px] text-forest">
                Drop to replace
              </div>
            )}
          </div>

          <p className="mt-2 truncate text-center text-[12.5px] text-muted" title={file.name}>
            {file.name}
          </p>

          <div className="mt-2 grid grid-cols-2 border border-forest bg-paper">
            <button
              type="button"
              onClick={onPick}
              disabled={busy}
              className="min-h-9 border-r border-forest px-2 text-[13.5px] font-medium text-forest transition-colors hover:bg-sage-soft focus-visible:relative focus-visible:z-10 disabled:opacity-40"
            >
              Replace
            </button>
            <button
              type="button"
              onClick={onRemove}
              className="min-h-9 px-2 text-[13.5px] font-medium text-forest transition-colors hover:bg-sage-soft focus-visible:relative focus-visible:z-10"
            >
              Remove
            </button>
          </div>

          {overlayUrl && (
            <div className="mt-2">
              <button
                type="button"
                onClick={onToggleOverlay}
                aria-pressed={showOverlay}
                className={`min-h-9 w-full border border-forest px-3 text-[13.5px] font-medium transition-colors ${
                  showOverlay
                    ? "bg-sage font-semibold text-forest-deep"
                    : "bg-paper text-forest hover:bg-sage-soft"
                }`}
              >
                {showOverlay ? "Hide illustrative overlay" : "Show illustrative overlay"}
              </button>
              {showOverlay && (
                <p className="mt-1.5 text-center text-[12px] leading-snug text-muted">
                  Browser pixel contrast only, not model Grad-CAM.
                </p>
              )}
            </div>
          )}
        </div>
      ) : (
        <div>
          <button
            type="button"
            onClick={onPick}
            {...dragProps}
            className={`flex aspect-square w-full flex-col items-center justify-center border-2 border-dashed px-4 text-center transition-colors ${
              dragging
                ? "border-forest bg-sage"
                : "border-rule bg-ivory hover:border-forest hover:bg-sage-soft"
            }`}
          >
            <span className="font-serif text-[1.25rem] font-semibold text-forest">
              {dragging ? "Release to add" : "Drop a JPG or PNG"}
            </span>
            <span className="mt-1.5 text-[14.5px] text-muted">
              or <span className="text-forest underline underline-offset-4">choose a file</span>
            </span>
          </button>
          <button
            type="button"
            onClick={onSample}
            className="mt-2.5 min-h-9 w-full border border-forest bg-paper px-3 text-[13.5px] font-medium text-forest transition-colors hover:bg-sage-soft"
          >
            Use the sample photograph
          </button>
        </div>
      )}
      {error && (
        <p
          role="alert"
          className="mt-2 border border-[#a64b25]/50 bg-[#a64b25]/[0.06] px-3 py-2 text-[13.5px] leading-snug text-[#8a3c1c]"
        >
          {error}
        </p>
      )}
    </div>
  );
}
