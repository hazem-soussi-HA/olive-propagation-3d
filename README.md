# أرضي / Ardi — منصة الفلاح الحديث

> A modern trilingual farm workspace for Tunisian growers: choose a tree, set real
> field conditions, and get a personalized 3D growth simulation, seasonal calendar,
> task checklist, and irrigation/fertilization guidance.

**Live site:** https://hazem-soussi-HA.github.io/olive-propagation-3d/

**Author:** © 2026 **Hazem Soussi** — Computer Science Engineer

---

## What it does

Ardi turns a farmer's real inputs into a practical plan:

- **Farm setup (wizard):** tree type, Tunisian variety, region, soil, irrigation method,
  propagation method, planting date, tree count, and area.
- **Dashboard:** suitability score, climate/soil/water/method breakdown, water need by
  season, growth progress, and the next tasks.
- **3D simulation:** a parametric field scene that grows the selected tree through 6
  stages, with timeline controls, camera views, and a shareable video export.
- **Calendar:** 12 personalized months of tasks (pruning, irrigation, fertilization,
  protection, harvest, soil care) with local tips.
- **Tasks:** browser-saved checklist with progress, filters, and reset.
- **Guidance:** irrigation volumes, fertilization, pruning, soil notes, planting density,
  and common pests with signs and actions.
- **Tree library:** 6 Tunisian-relevant species with varieties, climate fit, stages, and
  recommended methods.

## Supported trees

Olive (الزيتون), Almond (اللوز), Fig (التين), Pomegranate (الرمان), Citrus (الحمضيات),
Date palm (النخيل).

## Languages and signature

| Language | Signature |
| --- | --- |
| العربية (RTL, default) | © حازم السوسي — مهندس إعلامية |
| Français | © Hazem Soussi — Ingénieur en informatique |
| English | © Hazem Soussi — Computer Science Engineer |

The signature appears in the UI and in exported videos (intro, watermark, outro).

## Privacy and disclaimer

- Farm data and task progress are stored **locally in the browser** (`localStorage`).
- Ardi is an **educational guidance tool**. It does not replace an agronomist or
  agricultural extension services. Real decisions depend on field observation, soil
  tests, local climate, and plant health.

## Run locally

Static site, no build step, no runtime CDN. Three.js, OrbitControls, mp4-muxer, and
fonts are vendored locally.

```bash
python3 -m http.server 8080
# open http://localhost:8080/
```

### Secure local server (nginx + HTTPS)

```bash
sudo ./deploy/local/setup-local-nginx.sh
```

- **https://localhost:8443/** — app
- **http://localhost:8080/** — redirects to HTTPS

See [deploy/local/README.md](deploy/local/README.md) for certificate trust and options.

## Video export

From the Simulation page, click **Create video**. Choose format (16:9 / 1:1 / 9:16) and
pace. The export renders the 3D scene with an intro card, stage labels, watermark, and
an outro card carrying the author signature. MP4 is used when WebCodecs AVC is
available; browsers without it fall back to MediaRecorder (WebM/MP4 depending on support).

## Project structure

```text
index.html                 # Ardi app shell (hash-routed)
assets/css/site.css        # visual system
assets/js/app.js           # routing, wizard, views, task state
assets/js/simulation.js    # Three.js parametric tree + video export
assets/js/plan.js          # suitability/water/timeline engine
assets/js/i18n/            # ar/fr/en dictionaries + runtime
assets/js/data/            # species, regions, soils, methods
vendor/                    # Three.js r160, mp4-muxer
deploy/local/              # nginx HTTPS config
```

## Credits

Photographs are sourced from Wikimedia Commons and credited in-app (About page) with
author and license. Three.js (MIT) and mp4-muxer are vendored.
