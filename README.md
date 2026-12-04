# The Tunisian Olive Guide — دليل الزيتون التونسي

> A trilingual, client-facing field guide to Tunisian olive growing — Arabic-first,
> with French and English, real field photography, a seven-stage interactive scene,
> a yearly work calendar, and a ready-to-share video export.

**Live guide:** https://hazem-soussi-HA.github.io/olive-propagation-3d/

**Author:** © 2026 **Hazem Soussi** — Computer Science Engineer

---

## About the guide

This is not a technical demo dressed as an agricultural page. It is a practical guide
for farmers, nursery growers, and anyone interested in Tunisian olive growing. The
content follows the language of the field: choosing a variety, preparing cuttings,
rooting, acclimatising, planting, and caring for the tree through the seasons.

The interface opens in **Arabic (RTL)** by default. French and English are one click
away, and the chosen language is remembered in the browser. All content, navigation,
labels, and the exported video are localised.

## What the guide includes

| Section | What it offers |
| --- | --- |
| **Seven-stage guide** | From choosing a mother branch to a young tree ready for planting. Click any stage to move the interactive scene to that moment. |
| **Interactive scene** | A natural table-top propagation scene: terracotta pot, glass cloche, organic cutting, leaves, roots, mist, and a soft Tunisian grove backdrop. |
| **Timeline & camera** | Play, pause, scrub, reset, change speed, orbit freely, or use the overview / roots / leaves camera views. |
| **Six Tunisian varieties** | Chemlali, Chetoui, Zalmati, Meski, Sayali, and Oueslati, with region, use, traits, and a short field note. |
| **Yearly calendar** | Twelve months of practical tasks and a monthly tip, with the current month highlighted. |
| **Field advice** | Six common problems with symptoms and practical actions. |
| **Culture & gallery** | Ten real photographs from Wikimedia Commons, with full attribution and licences. |
| **Video export** | Creates a signed MP4 (or WebM fallback) in 16:9, 1:1, or 9:16 for LinkedIn, YouTube, Reels, or Stories. |
| **Honest disclaimer** | The guide is educational and does not replace an agronomist or the agricultural extension services. |

## Language and signature

| Language | Signature |
| --- | --- |
| العربية | © حازم السوسي — مهندس إعلامية |
| Français | © Hazem Soussi — Ingénieur en informatique |
| English | © Hazem Soussi — Computer Science Engineer |

The signature is visible in the page footer, in the scene credit, and inside the
exported video (opening card, watermark, and closing card).

## Run locally

The page is a static site with ES modules. No build step and no runtime CDN are
required — Three.js, OrbitControls, mp4-muxer, and all fonts are vendored.

```bash
python3 -m http.server 8080
# open http://localhost:8080/
```

### Secure local server (nginx + HTTPS)

For a TLS-enabled local server with security headers and locked-down routes:

```bash
sudo ./deploy/local/setup-local-nginx.sh
```

- **https://localhost:8443/** — the guide
- **http://localhost:8080/** — 301 redirect to HTTPS

The certificate is self-signed, so the browser shows a one-time warning. See
[deploy/local/README.md](deploy/local/README.md) for certificate trust, port
changes, Basic Auth, and operations.

## Creating a video

1. Open the guide and click **إنشاء فيديو / Créer une vidéo / Create a video**.
2. Choose a format:
   - `1920 × 1080` — 16:9 for LinkedIn video, YouTube, or an article.
   - `1080 × 1080` — 1:1 for the LinkedIn feed.
   - `1080 × 1920` — 9:16 for Reels or Stories.
3. Choose a pace: calm (~38 s), balanced (~28 s), or fast (~22 s).
4. Press **ابدأ الإنشاء**. The browser renders the frames and downloads the file
   automatically when it is ready.

The export includes an opening title card, a slow cinematic camera move, a closing
author card, and a permanent `© Hazem Soussi` watermark. The video is intentionally
silent: LinkedIn autoplays muted, and the visuals carry the story.

### Browser support

| Browser | Export path | Result |
| --- | --- | --- |
| Chrome / Edge 94+ | WebCodecs + `mp4-muxer` | MP4 (H.264) |
| Safari 16.4+ | WebCodecs + `mp4-muxer` | MP4 (H.264) |
| Firefox 130+ | WebCodecs (H.264 support varies) | MP4 or fallback |
| Older browsers | `MediaRecorder` | MP4 if supported, otherwise WebM |

WebM files can be converted to MP4 with any standard converter if needed.

## Tech stack

- **Three.js** `r160` + `OrbitControls` — real-time 3D scene, PBR materials,
  shadows, and camera views (vendored under `vendor/three/`).
- **mp4-muxer** `5.1.5` — MP4 container for the frame-accurate export (vendored).
- **WebCodecs** `VideoEncoder` / `VideoFrame` — H.264 encoding where supported.
- **MediaRecorder** + `canvas.captureStream()` — real-time fallback.
- **Plain HTML, CSS, and ES modules** — no build step, no framework, no CDN.
- **Local fonts** — Noto Naskh Arabic, Noto Sans Arabic, Cormorant Garamond, and
  Source Sans 3, with their OFL licences under `assets/fonts/`.
- **GitHub Actions → GitHub Pages** — automatic deployment from `main`.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which:

1. checks that `index.html` exists,
2. copies `index.html`, `assets/`, and `vendor/` into `_site/`,
3. adds `.nojekyll`,
4. uploads the folder as a Pages artifact and deploys it.

The workflow can also be started manually from the **Actions** tab.

## Project structure

```text
.
├── index.html                     # semantic trilingual page shell
├── assets/
│   ├── css/site.css               # olive / cream / terracotta design system
│   ├── js/
│   │   ├── app.js                 # page rendering and language switching
│   │   ├── simulation.js          # 3D scene, timeline, and video export
│   │   └── i18n/                  # ar.js (default), fr.js, en.js, index.js
│   ├── img/                       # field photography, backdrop, and icons
│   └── fonts/                     # vendored WOFF2 files and OFL licences
├── vendor/
│   ├── three/                     # Three.js r160 + OrbitControls
│   └── mp4-muxer/                 # MP4 muxer
├── deploy/local/                  # nginx HTTPS setup (self-signed)
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD
├── LINKEDIN_POST.md               # sharing kit and caption drafts
├── LICENSE
└── README.md
```

## Content, sources, and licences

- The agronomic content is based on common Mediterranean olive-growing practices,
  with attention to Tunisian terms and local realities. It is intentionally
  practical and cautious; doses, timings, and varieties should always be adapted
  to the soil, climate, water supply, and local extension advice.
- Photographs are from **Wikimedia Commons** under **CC BY-SA 2.0 / 4.0**. The
  author, licence, and source link for each image are listed in the guide's
  **مصادر الصور / Sources des photos / Photo credits** section.
- The code is released under the **MIT licence**. Third-party libraries retain
  their own licences (Three.js — MIT, mp4-muxer — MIT; fonts — SIL OFL).

## Educational disclaimer

This guide is an educational and advisory resource. It does **not** replace a visit
from an agronomist or the official agricultural extension services. Results vary
with soil, climate, variety, water availability, and propagation conditions.

## License

MIT © 2026 Hazem Soussi — see [LICENSE](LICENSE).
