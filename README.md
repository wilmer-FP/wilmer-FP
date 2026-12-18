<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg">
  <img src="assets/header-light.svg" width="100%" alt="Codex sheet WFP-000: the W·F crest, a shield with a mural crown and two crossed drafting dividers inside a ring of runes, beside the name Wilmer Flórez, backend engineer in training, Systems Engineering student in Pamplona, Colombia. Focus: I backend (APIs, data models and PostgreSQL), II distributed systems (queues, sync, failure handling), III applied ML (models that ship as tested software). Current quest: run DermAI analyses through pgconveyor. The plan of the works shows a built client, API and PostgreSQL drawn as towers, with couriers moving along the built roads, and a built job queue (pgconveyor, in Go); the Python worker and the links between the queue and the API are planned and drawn with dashed lines.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/scribe-dark.svg">
  <img src="assets/scribe-light.svg" width="100%" alt="A quill writes, one line at a time: Backend engineer in training · Pamplona, Colombia. Building pgconveyor: a job queue inside PostgreSQL. DermAI: skin-lesion analysis in the browser or behind an API. Shipping machine-learning models as tested software. Current quest: run DermAI analyses through pgconveyor.">
</picture>

I build backend systems the way they are drawn here: components with clear contracts, tests that run against a real database, and an honest note of what is built and what is still planned. Dashed lines mean planned; couriers only travel on roads that exist.

<sub>ES — Estudiante de Ingeniería de Sistemas en Pamplona, Colombia. Construyo backend, sistemas distribuidos y ML aplicado; las líneas discontinuas indican lo que aún está planeado.</sub>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/divider-dark.svg">
  <img src="assets/divider-light.svg" width="100%" alt="">
</picture>

## The works

**WFP-101 · [DermAI](https://github.com/wilmer-FP/dermai)** — skin-lesion image analysis that runs in the browser or behind an API. [Live demo](https://wilmer-fp.github.io/dermai/) · educational prototype, not a medical device.

<a href="https://github.com/wilmer-FP/dermai">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/projects/dermai-dark.svg">
    <img src="assets/projects/dermai-light.svg" width="100%" alt="Sheet WFP-101, DermAI plan of the works: a browser client (React, TypeScript, ONNX Runtime Web, OpenCV.js) calls a FastAPI API over HTTP/JSON; the API stores images and analyses in PostgreSQL 16 and runs an AI module (U-Net with ResNet-18, OpenCV heuristic) in-process; the ONNX export also runs in the browser. Notes: not a diagnostic tool; runs in the browser or behind the API; 149 Python and 100 frontend tests in CI; model trained on 13 images as a proof of concept; browser and Python agree on at least 99 % of pixel labels.">
  </picture>
</a>

**WFP-102 · [pgconveyor](https://github.com/wilmer-FP/pgconveyor)** — a job queue that lives inside PostgreSQL: workers claim jobs with `SKIP LOCKED`, hold them with heartbeated leases, and the attempt number fences off workers that stalled. In development; its delivery guarantees are tested in CI.

<a href="https://github.com/wilmer-FP/pgconveyor">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/projects/pgconveyor-dark.svg">
    <img src="assets/projects/pgconveyor-light.svg" width="100%" alt="Sheet WFP-102, pgconveyor plan of the works: a Go producer enqueues jobs into PostgreSQL 16 and 17 inside the application's own transaction; the database holds the conveyor.jobs table, six protocol functions and LISTEN/NOTIFY; a Go worker claims jobs with SKIP LOCKED, heartbeats and fences by attempt, and is woken by NOTIFY. JSON contract vectors verify the SQL protocol. A planned Python client for DermAI, drawn dashed, will make the same calls. Notes: at-least-once delivery with the attempt number as fencing token; guarantees G2, G3, G5 and G6 verified in CI on PostgreSQL 16 and 17; no benchmarks yet.">
  </picture>
</a>

## Armory

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/armory-dark.svg">
  <img src="assets/armory-light.svg" width="100%" alt="Armory, the bill of materials as eight plaques: I backend — Python, FastAPI, SQLAlchemy, Alembic, used in the DermAI backend; II data — PostgreSQL 16 and 17, PL/pgSQL, used in DermAI storage, the pgconveyor protocol and integration tests in CI; III interface — TypeScript, React, used in the DermAI frontend; IV machine learning — PyTorch, OpenCV, ONNX Runtime, used in the DermAI model and heuristic; V quality — pytest, Vitest, mypy, ruff, used in DermAI quality checks; VI systems — Go, pgx, golangci-lint, used in the pgconveyor client, worker and CI; VII operations — Docker, GitHub Actions, CodeQL, used in DermAI and pgconveyor CI and the DermAI deployment; VIII coursework — C with OpenMP, Java, Node.js, university coursework that is not public.">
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
| DermAI on pgconveyor | Image analysis as a background job: Python client and worker, `202 Accepted` from the API | DermAI analyzes images inside the request today |
| Failure-injection tests and benchmarks for pgconveyor | Kill workers, restart PostgreSQL, cut connections; measure throughput | Guarantees G1, G4 and G7 are designed but not yet tested |
| Contributions to lockcheck | Report non-concurrent `drop_index` correctly; machine-readable output | DermAI's CI uses it to catch migrations that lock tables |

## Contact

[wilmer.florez07011@gmail.com](mailto:wilmer.florez07011@gmail.com) — feedback on my code and collaboration on backend or data projects are welcome.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/divider-dark.svg">
  <img src="assets/divider-light.svg" width="100%" alt="">
</picture>
