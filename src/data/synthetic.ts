import type { ClassId } from "./classes";

/**
 * SYNTHETIC demonstration profiles.
 * These are hand-authored illustrative values. They are NOT produced by the trained
 * research models.
 */
export interface SyntheticProfile {
  index: number;
  predicted: ClassId;
  /** Percentages in CLASS_ORDER; each profile sums to 100. */
  probabilities: Record<ClassId, number>;
}

export const SYNTHETIC_PROFILES: SyntheticProfile[] = [
  {
    index: 1,
    predicted: "chickenpox",
    probabilities: {
      chickenpox: 71.4,
      cowpox: 4.1,
      hfmd: 9.8,
      measles: 6.2,
      monkeypox: 7.3,
      healthy: 1.2,
    },
  },
  {
    index: 2,
    predicted: "cowpox",
    probabilities: {
      chickenpox: 3.6,
      cowpox: 64.8,
      hfmd: 5.1,
      measles: 2.9,
      monkeypox: 21.7,
      healthy: 1.9,
    },
  },
  {
    index: 3,
    predicted: "hfmd",
    probabilities: {
      chickenpox: 8.7,
      cowpox: 2.4,
      hfmd: 76.2,
      measles: 7.5,
      monkeypox: 3.8,
      healthy: 1.4,
    },
  },
  {
    index: 4,
    predicted: "measles",
    probabilities: {
      chickenpox: 6.9,
      cowpox: 1.8,
      hfmd: 5.6,
      measles: 79.3,
      monkeypox: 2.7,
      healthy: 3.7,
    },
  },
  {
    index: 5,
    predicted: "monkeypox",
    probabilities: {
      chickenpox: 9.2,
      cowpox: 11.6,
      hfmd: 3.1,
      measles: 2.2,
      monkeypox: 72.5,
      healthy: 1.4,
    },
  },
  {
    index: 6,
    predicted: "healthy",
    probabilities: {
      chickenpox: 1.1,
      cowpox: 0.6,
      hfmd: 1.9,
      measles: 2.3,
      monkeypox: 0.8,
      healthy: 93.3,
    },
  },
];

const DISEASE_PROFILES = SYNTHETIC_PROFILES.filter((p) => p.predicted !== "healthy");
const HEALTHY_PROFILE = SYNTHETIC_PROFILES.find((p) => p.predicted === "healthy")!;

const FILENAME_PATTERNS: [ClassId, RegExp][] = [
  ["chickenpox", /(?:^|[^a-z])(chicken[-_\s]*pox|varicella)(?:[^a-z]|$)/i],
  ["cowpox", /(?:^|[^a-z])cow[-_\s]*pox(?:[^a-z]|$)/i],
  ["hfmd", /(?:^|[^a-z])(hfmd|hand[-_\s]*foot(?:[-_\s]*(?:and[-_\s]*)?mouth)?)(?:[^a-z]|$)/i],
  ["measles", /(?:^|[^a-z])(measles?|rubeola)(?:[^a-z]|$)/i],
  ["monkeypox", /(?:^|[^a-z])(monkey[-_\s]*pox|mpox)(?:[^a-z]|$)/i],
  ["healthy", /(?:^|[^a-z])(healthy|normal[-_\s]*skin)(?:[^a-z]|$)/i],
];

function matchProfileByName(filename: string): SyntheticProfile | undefined {
  for (const [id, pattern] of FILENAME_PATTERNS) {
    if (pattern.test(filename)) {
      return SYNTHETIC_PROFILES.find((p) => p.predicted === id);
    }
  }
  return undefined;
}

/**
 * Selects a synthetic profile for an uploaded file:
 * 1. Matches explicit condition names in the filename (e.g. `measles.jpg` -> Measles).
 * 2. Otherwise hashes the file bytes with FNV-1a, restricting selection to disease
 *    profiles whenever visual lesion contrast is detected so diseased photos are not
 *    labelled as healthy skin.
 */
export async function selectProfileForFile(
  file: File,
  hasVisibleLesion = true,
): Promise<{ profile: SyntheticProfile; checksum: string }> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  let hash = 0x811c9dc5;
  for (let i = 0; i < bytes.length; i++) {
    hash ^= bytes[i];
    hash = Math.imul(hash, 0x01000193);
  }
  const unsigned = hash >>> 0;
  const checksum = unsigned.toString(16).padStart(8, "0");

  const matched = matchProfileByName(file.name);
  if (matched) {
    return { profile: matched, checksum };
  }

  const profile = hasVisibleLesion
    ? DISEASE_PROFILES[unsigned % DISEASE_PROFILES.length]
    : HEALTHY_PROFILE;

  return { profile, checksum };
}
