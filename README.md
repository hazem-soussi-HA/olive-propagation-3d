# Olive Propagation 3D — محاكاة إكثار الزيتون بالافتسال

> An interactive, browser-based 3D time-lapse of olive tree propagation by cuttings —
> with a clickable phase timeline and one-click **MP4 export** for LinkedIn.

**Live demo:** https://hazem-soussi-HA.github.io/olive-propagation-3d/

**Author:** © 2026 **Hazem Soussi** — Ethical Computer Science Engineer

---

## Overview

This project turns an agronomy process into an explorable 3D story. It simulates the
seven stages of propagating olive trees from stem cuttings (*الافتسال*), from selecting
a mother branch to a ready-to-plant sapling, and maps them onto a scrubbable timeline.

The 3D scene is generated in real time with **Three.js**: the cutting descends into a
transparent pot, a hormone-treatment ring pulses at its base, callus tissue forms, roots
branch downward, and leaves unfold during acclimation.

## Features

| Feature | Description |
| --- | --- |
| **7-phase hypertext guide** | Click any phase card to jump the 3D scene and timeline to that stage. |
| **3D time-lapse** | Procedural cutting, callus, 15+ branched roots, and 13 leaves — all animated. |
| **Timeline scrubbing** | 0–8 week slider with play/pause, reset, and 0.5×–4× speeds. |
| **Cinematic camera** | Orbit/zoom manually, or enable the slow auto-rotation. |
| **MP4 recording** | Exports a real H.264 MP4 via WebCodecs + `mp4-muxer`, with intro/outro cards. |
| **Graceful fallback** | Falls back to `MediaRecorder` (MP4 where supported, otherwise WebM). |
| **Copyright baked in** | A `© Hazem Soussi` badge is rendered inside the WebGL canvas, so it appears in every export. |
| **Responsive** | Desktop, tablet, and mobile layouts (RTL Arabic UI). |

## Recording

1. Click **Record MP4** in the bottom control bar.
2. Choose a format:
   - `1920 × 1080` — 16:9 (YouTube / LinkedIn video)
   - `1080 × 1080` — square (LinkedIn feed)
   - `1080 × 1920` — vertical (Reels / Stories)
3. Pick a simulation speed (`1×`, `1.5×`, `2×`).
4. Press **بدء التسجيل**. The encoder renders frame-by-frame and downloads the file
   automatically when finished.

The export includes:

- an opening title card,
- a slow cinematic camera orbit,
- a closing card with the author credit,
- the permanent `© Hazem Soussi` watermark.

> The video is silent by design — LinkedIn autoplays muted, and the visuals carry the story.

### Browser support

| Browser | Export path | Result |
| --- | --- | --- |
| Chrome / Edge 94+ | WebCodecs + `mp4-muxer` | **MP4 (H.264)** |
| Safari 16.4+ | WebCodecs + `mp4-muxer` | **MP4 (H.264)** |
| Firefox 130+ | WebCodecs (H.264 support varies) | MP4 or fallback |
| Older browsers | `MediaRecorder` | MP4 if supported, otherwise WebM |

WebM files can be converted to MP4 with any standard converter if needed.

## Tech stack

- [Three.js](https://threejs.org/) `r160` — WebGL scene, shadows, `OrbitControls` (vendored)
- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) `5.1.5` — MP4 container (vendored)
- **WebCodecs** `VideoEncoder` / `VideoFrame` — frame-accurate H.264 encoding
- **MediaRecorder** + `canvas.captureStream()` — real-time fallback
- Plain HTML / CSS / ES modules — no build step, **no runtime CDN**
- **GitHub Actions** → **GitHub Pages** for deployment

## Run locally

No dependencies to install:

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

A local server is required because the page uses ES modules. All libraries are
vendored under `vendor/`, so the simulation works fully offline.

### Secure local server (nginx + HTTPS)

For a TLS-enabled local server with security headers and locked-down routes:

```bash
sudo ./deploy/local/setup-local-nginx.sh
```

- **https://localhost:8443/** — the simulation
- **http://localhost:8080/** — 301 redirect to HTTPS

See [deploy/local/README.md](deploy/local/README.md) for certificate trust,
port changes, Basic Auth, and operations.

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`, which:

1. assembles a minimal `_site/` folder (`index.html` + `.nojekyll`),
2. uploads it as a Pages artifact,
3. deploys it to GitHub Pages.

You can also run the workflow manually from the **Actions** tab.

## Project structure

```
.
├── index.html                    # the complete simulation (UI + engine)
├── vendor/                       # Three.js + mp4-muxer (pinned, offline)
├── archive/
│   ├── v1-base-simulation.html   # earlier 3D-only draft
│   └── v2-recording-source.html  # source export before final fixes
├── .github/workflows/deploy.yml  # GitHub Pages CI/CD
├── deploy/local/                 # nginx HTTPS setup (self-signed)
├── LINKEDIN_POST.md              # recording + caption kit
├── LICENSE
└── README.md
```

## Notes on the simulation

The timeline is intentionally compressed: the rooting phase represents roughly six weeks
in a few seconds (`×100` time-lapse). Real propagation success depends on cultivar,
temperature, humidity, substrate, and hormone concentration — typically **60–90 %** for
olive cuttings.

This project is an **educational visualization**, not agronomic advice. For real
propagation, consult local agricultural extension guidance.

## Ethics & attribution

- The simulation is provided for education and demonstration.
- The author credit and copyright notice are part of the rendered output. If you remix
  or reuse the project, please keep the attribution intact.
- Third-party libraries retain their own licenses (Three.js — MIT, mp4-muxer — MIT).

## License

MIT © 2026 Hazem Soussi — see [LICENSE](LICENSE).
