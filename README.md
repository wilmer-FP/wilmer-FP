<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.png">
  <img src="assets/header-light.png" width="100%" alt="Engineering drawing WFP-000: Wilmer Flórez, backend engineer in training, Systems Engineering student in Pamplona, Colombia. Focus: backend, distributed systems and applied ML. The drawing shows a built client, API and PostgreSQL system and a built job queue (pgconveyor, in Go); the analysis worker in Python and the links that connect the queue to the API are planned and drawn with dashed lines.">
</picture>

I build backend systems the way they are drawn here: components with clear contracts, tests that run against a real database, and an honest note of what is built and what is still planned. Dashed lines mean planned.

<sub>ES — Estudiante de Ingeniería de Sistemas en Pamplona, Colombia. Construyo backend, sistemas distribuidos y ML aplicado; las líneas discontinuas indican lo que aún está planeado.</sub>

## Drawings

**WFP-101 · [DermAI](https://github.com/wilmer-FP/dermai)** — skin-lesion image analysis that runs in the browser or behind an API. [Live demo](https://wilmer-fp.github.io/dermai/) · educational prototype, not a medical device.

<a href="https://github.com/wilmer-FP/dermai">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/projects/dermai-dark.png">
    <img src="assets/projects/dermai-light.png" width="100%" alt="Drawing WFP-101, DermAI system arrangement: a browser client (React, TypeScript, ONNX Runtime Web, OpenCV.js) calls a FastAPI API over HTTP/JSON; the API stores images and analyses in PostgreSQL 16 and runs an AI module (U-Net with ResNet-18, OpenCV heuristic) in-process; the ONNX export also runs in the browser. Notes: not a diagnostic tool; 149 Python and 100 frontend tests in CI.">
  </picture>
</a>

**WFP-102 · [pgconveyor](https://github.com/wilmer-FP/pgconveyor)** — a job queue that lives inside PostgreSQL: workers claim jobs with `SKIP LOCKED`, hold them with heartbeated leases, and the attempt number fences off workers that stalled. In development; its delivery guarantees are tested in CI.

<a href="https://github.com/wilmer-FP/pgconveyor">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/projects/pgconveyor-dark.png">
    <img src="assets/projects/pgconveyor-light.png" width="100%" alt="Drawing WFP-102, pgconveyor system arrangement: a Go producer enqueues jobs into PostgreSQL 16 and 17 inside the application's own transaction; the database holds the conveyor.jobs table, six protocol functions and LISTEN/NOTIFY; a Go worker claims jobs with SKIP LOCKED, heartbeats and fences by attempt, and is woken by NOTIFY. JSON contract vectors verify the SQL protocol. A planned Python client for DermAI, drawn dashed, will make the same calls. Notes: at-least-once delivery with the attempt number as fencing token; guarantees G2, G3, G5 and G6 verified in CI; no benchmarks yet.">
  </picture>
</a>

## Planned

| Next | What | Why |
|---|---|---|
| DermAI on pgconveyor | Image analysis as a background job: Python client and worker, `202 Accepted` from the API | DermAI analyzes images inside the request today |
| Failure-injection tests and benchmarks for pgconveyor | Kill workers, restart PostgreSQL, cut connections; measure throughput | Guarantees G1, G4 and G7 are designed but not yet tested |
| Contributions to lockcheck | Report non-concurrent `drop_index` correctly; machine-readable output | DermAI's CI uses it to catch migrations that lock tables |

## Bill of materials

| Item | Components | Used in |
|---|---|---|
| 1 | Python · FastAPI · SQLAlchemy · Alembic | DermAI backend |
| 2 | PostgreSQL 16 · 17 · PL/pgSQL | DermAI storage; pgconveyor protocol; integration tests in CI |
| 3 | TypeScript · React | DermAI frontend |
| 4 | PyTorch · OpenCV · ONNX Runtime | DermAI model and heuristic |
| 5 | pytest · Vitest · mypy · ruff | DermAI quality checks |
| 6 | Go · pgx · golangci-lint | pgconveyor client, worker and CI |
| 7 | Docker · GitHub Actions · CodeQL | DermAI and pgconveyor CI, DermAI deployment |
| 8 | C (OpenMP) · Java · Node.js | Coursework |

## Contact

[wilmer.florez07011@gmail.com](mailto:wilmer.florez07011@gmail.com) — feedback on my code and collaboration on backend or data projects are welcome.
