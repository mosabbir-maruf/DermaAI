import type { ClassId } from "./classes";

/** MCVSLD dataset on Mendeley Data. */
export const DATASET = {
  name: "MCVSLD",
  source: "Mendeley Data",
  total: 9060,
  inputSize: "224 × 224",
  classes: [
    { id: "monkeypox", count: 3408, image: "images/dataset/monkeypox.jpg" },
    { id: "hfmd", count: 1932, image: "images/dataset/hfmd.jpg" },
    { id: "healthy", count: 1368, image: "images/dataset/healthy.jpg" },
    { id: "chickenpox", count: 900, image: "images/dataset/chickenpox.jpg" },
    { id: "cowpox", count: 792, image: "images/dataset/cowpox.jpg" },
    { id: "measles", count: 660, image: "images/dataset/measles.jpg" },
  ] satisfies { id: ClassId; count: number; image: string }[],
};

export const DATASET_MAX_COUNT = Math.max(...DATASET.classes.map((c) => c.count));
