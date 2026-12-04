import type { ClassId } from "./classes";

export const THESIS = {
  title:
    "Hybrid CNN–Transformer Model for Automatic Multi-Class Dermatological Image Classification",
};

/** Final model: hybrid ensemble with soft voting and test-time augmentation. */
export const HEADLINE = {
  bestAccuracy: 97.97,
  weightedPrecision: 97.98,
  weightedF1: 97.97,
  macroF1: 97.53,
  correct: 1111,
  testImages: 1134,
  vitCrossValidation: "97.84 ± 0.27%",
  bestConfiguration: "Hybrid ensemble, soft voting with test-time augmentation",
  gainOverCnnOnly: 2.03,
};

interface AccuracyRow {
  name: string;
  family: "Single model" | "Ensemble";
  accuracy: number;
  final?: boolean;
}

/** Test accuracy by model and configuration. */
export const ACCURACY_TABLE: AccuracyRow[] = [
  { name: "DenseNet201 + CBAM", family: "Single model", accuracy: 95.15 },
  { name: "MobileNetV2 + CBAM", family: "Single model", accuracy: 93.83 },
  { name: "ViT-B/16", family: "Single model", accuracy: 97.44 },
  { name: "CNN ensemble, soft voting", family: "Ensemble", accuracy: 95.94 },
  { name: "Hybrid ensemble, average or weighted fusion", family: "Ensemble", accuracy: 97.8 },
  { name: "Hybrid ensemble, soft voting + TTA", family: "Ensemble", accuracy: 97.97, final: true },
];

export const ABLATION = { withoutCbam: 94.76, withCbam: 95.15 };

/** Earlier studies using different datasets and class sets (context only). */
export const BACKGROUND_STUDIES = [
  { study: "Hegde et al. [10]", approach: "LDA with handcrafted features", accuracy: 82.58 },
  { study: "Sahu et al. [12]", approach: "Traditional machine-learning ensemble", accuracy: 97.33 },
  { study: "Wu et al. [14]", approach: "CNN architectures", accuracy: 92.9 },
  { study: "Raha et al. [31]", approach: "Attention-based MobileNetV2", accuracy: 92.28 },
  { study: "Kumar et al. [22]", approach: "Compact SqueezeNet", accuracy: 97.04 },
];

/** Confusion matrix of the final model on the 1,134-image test set. */
export const CONFUSION_MATRIX: { labels: ClassId[]; rows: number[][] } = {
  labels: ["chickenpox", "cowpox", "hfmd", "healthy", "measles", "monkeypox"],
  rows: [
    [109, 2, 0, 1, 0, 1],
    [0, 95, 1, 2, 0, 1],
    [2, 1, 237, 1, 0, 1],
    [0, 0, 0, 168, 0, 3],
    [0, 0, 1, 0, 82, 0],
    [1, 3, 0, 0, 2, 420],
  ],
};

export const LIMITATIONS = [
  "A single dataset was used.",
  "The ensemble has a higher inference cost than a single model.",
  "The ensemble configuration was selected on the test set.",
  "Cross-validation was run for the individual models only.",
];

export const FUTURE_WORK = [
  "Independent clinical validation",
  "Validation-based ensemble selection",
  "Model compression",
  "Web and mobile deployment",
];

interface GradCamExample {
  title: string;
  source: string;
  originalSrc: string;
  heatmapSrc: string;
  note: string;
}

export const GRADCAM_EXAMPLES: GradCamExample[] = [
  {
    title: "CNN Grad-CAM example",
    source: "Evaluation sample",
    originalSrc: "images/gradcam/example-original.jpg",
    heatmapSrc: "images/gradcam/example-gradcam.jpg",
    note: "Warmer colours mark the regions that most influenced the CNN branch's prediction. In this example the strongest activation sits over the visible lesions rather than the surrounding skin.",
  },
];
