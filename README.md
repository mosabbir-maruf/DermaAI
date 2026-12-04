<div align="center">

<img src="./public/favicon.png" alt="DermaAI icon" width="72" height="72" />

# DermaAI

**An academic research prototype exploring dermatological image classification through hybrid convolutional and transformer-based architectures.**

[![by Mosabbir Maruf](https://img.shields.io/badge/by-Mosabbir%20Maruf-555555?style=flat)](https://github.com/mosabbir-maruf/)
[![ui React 19](https://img.shields.io/badge/ui-React%2019-149eca?style=flat&logo=react&logoColor=white)](https://react.dev/)
[![lang TypeScript](https://img.shields.io/badge/lang-TypeScript-3178c6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![bundler Vite 8](https://img.shields.io/badge/bundler-Vite%208-646cff?style=flat&logo=vite&logoColor=white)](https://vite.dev/)
[![styling Tailwind CSS v4](https://img.shields.io/badge/styling-Tailwind%20CSS%20v4-06b6d4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
<br />
[![dataset MCVSLD](<https://img.shields.io/badge/dataset-MCVSLD%20(9%2C060)-245c4a?style=flat>)](https://data.mendeley.com/)
[![accuracy 97.97%](https://img.shields.io/badge/test%20accuracy-97.97%25-1a4537?style=flat)](#reported-benchmarks)
[![live demo dermaai-prototype.pages.dev](https://img.shields.io/badge/demo-dermaai--prototype.pages.dev-f38020?style=flat&logo=cloudflarepages&logoColor=white)](https://dermaai-prototype.pages.dev/)
[![runtime Node.js 22](https://img.shields.io/badge/runtime-Node.js%2022-339933?style=flat&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![license MIT](https://img.shields.io/badge/license-MIT-245c4a?style=flat)](./LICENSE)

</div>

---

## Overview

DermaAI is a single-page academic research prototype built with React 19, TypeScript, Vite 8, and Tailwind CSS v4 to present and demonstrate hybrid convolutional and transformer-based dermatological image classification across six classes: **Chickenpox**, **Cowpox**, **Hand, Foot and Mouth Disease (HFMD)**, **Measles**, **Monkeypox (Mpox)**, and **Healthy Skin**. It pairs an interactive browser-only demonstration tabulation sheet (`TabulationSheet`) with cautious educational condition guidance (`ConditionGuide`), the sequential research pipeline (`MethodologyOverviewFigure`), reported test-set evaluation metrics (`Results`), and CNN Grad-CAM attribution pairs (`Explainability`).

> **Demonstration Notice:** The interactive upload workflow runs strictly in the browser using the File and Canvas APIs. Class probabilities are hand-authored synthetic profiles matched deterministically by FNV-1a file checksum, and the visual overlay computes local pixel contrast rather than neural network Grad-CAM. Nothing on this page constitutes a medical diagnosis.

---

## Architecture

```mermaid
flowchart LR
  subgraph Client["Client Runtime (Browser / Cloudflare Pages)"]
    direction TB
    UI["TabulationSheet<br/>File API + Drag & Drop"]
    Hash["FNV-1a Checksum<br/>Synthetic Profile Picker"]
    Canvas["Offscreen Canvas<br/>Center-Surround Saliency"]
    Guide["ConditionGuide<br/>6-Class Educational Tabs"]
    Research["Research Panels<br/>Methodology · Results · Grad-CAM"]

    UI --> Hash
    UI --> Canvas
    Hash --> Guide
  end

  subgraph Pipeline["Model Methodology (Reported Thesis Architecture)"]
    direction TB
    Data["MCVSLD Dataset<br/>9,060 Images · 6 Classes"]
    Prep["Preprocessing & Split<br/>224x224 · CLAHE · 70/20/10"]
    Branches["Parallel Examiners<br/>DenseNet201+CBAM · MobileNetV2+CBAM · ViT-B/16"]
    Fusion["Tri-Sight Fusion<br/>Soft Voting + TTA (97.97%)"]
    Eval["Output & Explainability<br/>Confusion Matrix · Grad-CAM"]

    Data --> Prep --> Branches --> Fusion --> Eval
  end

  Pipeline -. "Reported Metrics & Figures" .-> Research
```

---

## Reported Benchmarks

Metrics reported on the 1,134-image test set from the research evaluation (separate from the synthetic interactive demo):

| Configuration                                 | Family          | Test Accuracy |
| --------------------------------------------- | --------------- | ------------: |
| `DenseNet201 + CBAM`                          | Single model    |      `95.15%` |
| `MobileNetV2 + CBAM`                          | Single model    |      `93.83%` |
| `ViT-B/16`                                    | Single model    |      `97.44%` |
| `CNN ensemble, soft voting`                   | Ensemble        |      `95.94%` |
| `Hybrid ensemble, average or weighted fusion` | Ensemble        |      `97.80%` |
| **`Hybrid ensemble, soft voting + TTA`**      | **Final model** |  **`97.97%`** |

- **Correct classifications**: `1,111 / 1,134` test images (`+2.03` percentage points over CNN-only soft voting)
- **Additional headline metrics**: `97.98%` weighted precision, `97.97%` weighted F1-score, `97.53%` macro F1-score
- **DenseNet201 CBAM ablation**: `94.76%` without CBAM vs `95.15%` with CBAM (`+0.39%`)

---

## Project Structure

```text
.
├── .gitignore
├── .mise.toml
├── LICENSE
├── README.md
├── index.html
├── package.json
├── package-lock.json
├── pnpm-lock.yaml
├── tsconfig.json
├── vite.config.ts
├── wrangler.jsonc
├── public/
│   ├── favicon.png
│   ├── og-image.png
│   ├── robots.txt
│   ├── fonts/
│   │   ├── public-sans-latin-ext.woff2
│   │   ├── public-sans-latin.woff2
│   │   ├── source-serif-4-italic-latin-ext.woff2
│   │   ├── source-serif-4-italic-latin.woff2
│   │   ├── source-serif-4-latin-ext.woff2
│   │   └── source-serif-4-latin.woff2
│   ├── images/
│   │   ├── diu-logo.png
│   │   ├── dataset/
│   │   │   ├── chickenpox.jpg
│   │   │   ├── cowpox.jpg
│   │   │   ├── healthy.jpg
│   │   │   ├── hfmd.jpg
│   │   │   ├── measles.jpg
│   │   │   └── monkeypox.jpg
│   │   └── gradcam/
│   │       ├── example-gradcam.jpg
│   │       └── example-original.jpg
│   └── logos/
│       ├── react.png
│       ├── tailwindcss.png
│       ├── typescript.png
│       └── vite.png
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── vite-env.d.ts
    ├── components/
    │   ├── BulletList.tsx
    │   ├── ConditionGuide.tsx
    │   ├── Explainability.tsx
    │   ├── Footer.tsx
    │   ├── Header.tsx
    │   ├── Logo.tsx
    │   ├── Methodology.tsx
    │   ├── MethodologyOverviewFigure.tsx
    │   ├── ResearchArea.tsx
    │   ├── Results.tsx
    │   ├── Section.tsx
    │   └── TabulationSheet.tsx
    ├── data/
    │   ├── classes.ts
    │   ├── dataset.ts
    │   ├── results.ts
    │   └── synthetic.ts
    └── lib/
        └── saliencyOverlay.ts
```

---

## Local Development

### Prerequisites

- **Node.js** `22.x`
- **pnpm** `10.x` (configured in `.mise.toml` with `pnpm-lock.yaml`) or **npm**

### Commands

```bash
# Install dependencies
pnpm install

# Start the development server (default port 8443)
pnpm dev

# Typecheck and build the production bundle (outputs to dist/)
npx tsc --noEmit
pnpm build

# Preview the production build locally
pnpm preview

# Format source files with oxfmt
pnpm format
```

---

## Deployment

DermaAI compiles to static assets in `dist/` and can be hosted on **Cloudflare Pages** (or any static file host). Follow this runbook to deploy your own instance.

### 1. Pre-Deployment Setup

1. Fork or clone the repository and verify the local build succeeds:

   ```bash
   pnpm install --frozen-lockfile
   pnpm run build
   ```

2. _(Optional)_ Update the canonical, Open Graph, Twitter, and JSON-LD URLs in `index.html` to match your own `*.pages.dev` subdomain or custom domain.

### 2. Deploy via Cloudflare Pages

#### Option A: Dashboard (Git Integration)

1. Push your copy of the repository to GitHub or GitLab.
2. In the [Cloudflare Dashboard](https://dash.cloudflare.com/), go to **Workers & Pages** → **Create**, select **Looking to deploy Pages? Get started**, and import your repository.
3. Configure the build settings:
   - **Production branch**: `main`
   - **Framework preset**: `React (Vite)`
   - **Build command**: `pnpm run build`
   - **Build output directory**: `dist`
   - **Environment variables (optional)**: `NODE_VERSION` = `22`
4. Click **Save and Deploy**. Every push to `main` rebuilds `dist/` and publishes automatically.

#### Option B: CLI (Direct Upload)

```bash
# 1. Authenticate with your Cloudflare account
npx wrangler login

# 2. Build production assets into dist/
pnpm run build

# 3. Deploy to Cloudflare Pages (replace <project-name> with your unique project name)
npx wrangler pages deploy dist --project-name <project-name>
```

### 3. Post-Deploy Verification

- Open `https://<project-name>.pages.dev/` and verify an uploaded or sample image classifies properly.
- Confirm `/og-image.png` and `/robots.txt` load directly over HTTPS.

---

## Author & License

- **Author**: [Mosabbir Maruf](https://github.com/mosabbir-maruf/)
- **Repository**: [github.com/mosabbir-maruf/DermaAI](https://github.com/mosabbir-maruf/DermaAI)
- **License**: [MIT](./LICENSE)
