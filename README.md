<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg">
  <img src="assets/header-light.svg" width="100%" alt="Codex sheet WFP-000: the W·F crest, a shield with a mural crown and two crossed drafting dividers inside a ring of runes, beside the name Wilmer Flórez, backend engineer in training, Systems Engineering student in Pamplona, Colombia. Focus: I backend (APIs, data models and PostgreSQL), II distributed systems (queues, sync, failure handling), III applied ML (models that ship as tested software). Current quest: give pgconveyor a command line and metrics. The plan of the works shows a client, an API and PostgreSQL drawn as towers, and below them the job queue (pgconveyor) and its workers in Go and Python, all built, with couriers moving along the roads between them.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/scribe-dark.svg">
  <img src="assets/scribe-light.svg" width="100%" alt="A quill writes, one line at a time: Backend engineer in training · Pamplona, Colombia. pgconveyor: a job queue inside PostgreSQL, for Go and Python. DermAI: skin-lesion analysis in the browser or behind an API. Vigía: a landslide risk map that citizens update with photos. Veraz: photo restoration that shows what it made up. Current quest: give pgconveyor a command line and metrics.">
</picture>

I build backend systems the way they are drawn here: components with clear contracts, tests that run against a real database, and an honest note of what is built and what is still planned. Dashed lines mean planned; couriers only travel on roads that exist.

<sub>ES — Estudiante de Ingeniería de Sistemas en Pamplona, Colombia. Construyo backend, sistemas distribuidos y ML aplicado; las líneas discontinuas indican lo que aún está planeado.</sub>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/divider-dark.svg">
  <img src="assets/divider-light.svg" width="100%" alt="">
</picture>

## The works

**WFP-101 · [DermAI](https://github.com/wilmer-FP/dermai)** — skin-lesion image analysis that runs in the browser or behind an API with background workers. [Live demo](https://wilmer-fp.github.io/dermai/) · educational prototype, not a medical device.

<a href="https://github.com/wilmer-FP/dermai">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/projects/dermai-dark.svg">
    <img src="assets/projects/dermai-light.svg" width="100%" alt="Sheet WFP-101, DermAI plan of the works: a browser client (React, TypeScript, ONNX Runtime Web, OpenCV.js) calls a FastAPI API over HTTP/JSON; the API stores each analysis in PostgreSQL 16, enqueues its job in the same transaction and answers 202; a worker process takes the job, runs the AI module (U-Net with ResNet-18, OpenCV heuristic) in-process and stores the result and the end of the job in one transaction; the ONNX export also runs in the browser. Notes: not a diagnostic tool; runs in the browser or behind the API; 162 Python and 103 frontend tests in CI; model trained on 13 images as a proof of concept; browser and Python agree on at least 99 % of pixel labels.">
  </picture>
</a>

**WFP-102 · [pgconveyor](https://github.com/wilmer-FP/pgconveyor)** — a job queue that lives inside PostgreSQL, with clients and workers for Go and Python. Every delivery guarantee has a test that causes the failure it covers, and the [benchmarks](https://github.com/wilmer-FP/pgconveyor/blob/main/docs/benchmarks.md) say how they were measured. It runs DermAI's analyses.

<a href="https://github.com/wilmer-FP/pgconveyor">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/projects/pgconveyor-dark.svg">
    <img src="assets/projects/pgconveyor-light.svg" width="100%" alt="Sheet WFP-102, pgconveyor plan of the works: a Go client and a Python client enqueue jobs into PostgreSQL 16 and 17 inside the application's own transaction; the database holds the conveyor.jobs table, six protocol functions and LISTEN/NOTIFY; workers in Go and in Python claim jobs with SKIP LOCKED, heartbeat and fence by attempt, and are woken by NOTIFY. JSON contract vectors, run by every client, verify the SQL protocol. The conveyorctl command line and Prometheus metrics are drawn dashed: planned for 0.2. Notes: at-least-once delivery with the attempt number as fencing token; guarantees G1 to G7 verified in CI by killing workers and restarting PostgreSQL under load; 7,600 empty jobs per second on a desktop Ryzen 5 with concurrency 64; a million finished jobs do not slow a claim down.">
  </picture>
</a>

**WFP-103 · [Vigía](https://github.com/wilmer-FP/vigia)** — a landslide risk map for four hillside neighborhoods of Pamplona, updated by photos that citizens send to a Telegram bot. Team project; winner of a university AI fair in 2026. In Spanish.

<a href="https://github.com/wilmer-FP/vigia">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/projects/vigia-dark.svg">
    <img src="assets/projects/vigia-light.svg" width="100%" alt="Sheet WFP-103, Vigía plan of the works: reports arrive from a Telegram bot or a web chat, with photo and location and without photo metadata, at a FastAPI API with SQLite that also reads live rain from Open-Meteo; the API asks a photo classifier (CLIP on ONNX Runtime with logistic regression) what the photo shows, and two XGBoost models, on terrain and on rainfall, where and when the risk is high; a React and Leaflet map shows the risk on a 100-metre grid and explains it with SHAP values. Notes: covers four hillside neighborhoods of Pamplona, Colombia; relative risk levels, not predictions of an event; 53 of 59 held-out photos classified correctly; not yet validated with local landslide records; won a university AI fair in 2026.">
  </picture>
</a>

**WFP-104 · [Veraz](https://github.com/wilmer-FP/veraz)** — photo restoration that runs on your computer. One mode never contradicts the original file; the other rebuilds lost detail with neural networks and shows what it made up.

<a href="https://github.com/wilmer-FP/veraz">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/projects/veraz-dark.svg">
    <img src="assets/projects/veraz-light.svg" width="100%" alt="Sheet WFP-104, Veraz plan of the works: a web interface that only listens on 127.0.0.1 sends a photo to the pipeline (FastAPI and PyTorch, on CPU or GPU), which measures its noise and JPEG compression; the faithful mode combines the DRUNet and FFDNet denoisers with a conjugate gradient solver and enforces the JPEG intervals; the rebuild mode uses Real-ESRGAN and GFPGAN, fills marked damage and checks that faces keep their likeness; a report checks each guarantee, shows what was made up and leaves a note inside the PNG. Notes: the faithful mode never contradicts the file, checked after the model runs; the rebuild mode makes detail up and shows which; photos never leave the computer; published weights pinned by SHA-256, not trained here; CI on Linux and Windows.">
  </picture>
</a>

## Armory

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/armory-dark.svg">
  <img src="assets/armory-light.svg" width="100%" alt="Armory, the bill of materials as eight plaques: I backend — Python, FastAPI, SQLAlchemy, Alembic, used in DermAI, with FastAPI also in Vigía and Veraz; II data — PostgreSQL 16 and 17, PL/pgSQL, used in DermAI storage, the pgconveyor protocol and integration tests in CI; III interface — TypeScript, React, used in the DermAI and Vigía frontends; IV machine learning — PyTorch, OpenCV, ONNX Runtime, XGBoost, used in the DermAI, Vigía and Veraz models; V quality — pytest, Vitest, mypy, ruff, used in DermAI, with pytest, mypy and ruff in the other projects too; VI systems — Go, pgx, golangci-lint, used in the pgconveyor client, worker and CI; VII operations — Docker, GitHub Actions, CodeQL, used in the CI of every project and the DermAI deployment; VIII coursework — C with OpenMP, Java, Node.js, university coursework that is not public.">
</picture>

## Chronicle

Rendered every day from the GitHub API by [a workflow in this repository](.github/workflows/chronicle.yml); nothing in it is typed by hand.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/wilmer-FP/wilmer-FP/output/chronicle-dark.svg">
  <img src="https://raw.githubusercontent.com/wilmer-FP/wilmer-FP/output/chronicle-light.svg" width="100%" alt="Chronicle: public repositories, contributions in the last twelve months, longest streak, stars, and the share of code bytes per language in public repositories, as reported by the GitHub API on the date shown in the image.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/wilmer-FP/wilmer-FP/output/wyrm-dark.svg">
  <img src="https://raw.githubusercontent.com/wilmer-FP/wilmer-FP/output/wyrm-light.svg" width="100%" alt="The wyrm's hunt: the contribution calendar of the last year, where a winged wyrm (frost in the dark theme, fire in the light theme) flies over the grid and consumes every day that has contributions.">
</picture>

## Next quests

| Quest | What | Why |
|---|---|---|
| pgconveyor 0.2 | `conveyorctl`, to inspect, retry and prune jobs, and Prometheus metrics | Operating the queue takes SQL written by hand today |
| Contributions to lockcheck | Report non-concurrent `drop_index` correctly; machine-readable output | DermAI's CI uses it to catch migrations that lock tables |

## Contact

[wilmer.florez07011@gmail.com](mailto:wilmer.florez07011@gmail.com) — feedback on my code and collaboration on backend or data projects are welcome.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/divider-dark.svg">
  <img src="assets/divider-light.svg" width="100%" alt="">
</picture>
