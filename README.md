<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.png">
  <img src="assets/header-light.png" width="100%" alt="Engineering drawing WFP-000: Wilmer Flórez, backend engineer in training, Systems Engineering student in Pamplona, Colombia. Focus: backend, distributed systems and applied ML. The drawing shows a built client, API and PostgreSQL system, and a planned job queue and worker in Go drawn with dashed lines.">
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

## Planned

| Next | What | Why |
|---|---|---|
| Job queue in Go | Background jobs on PostgreSQL with retries, idempotency and documented delivery guarantees | DermAI analyzes images inside the request today |
| Contributions to lockcheck | Report non-concurrent `drop_index` correctly; machine-readable output | DermAI's CI uses it to catch migrations that lock tables |

## Bill of materials

| Item | Components | Used in |
|---|---|---|
| 1 | Python · FastAPI · SQLAlchemy · Alembic | DermAI backend |
| 2 | PostgreSQL 16 | DermAI storage, integration tests in CI |
| 3 | TypeScript · React | DermAI frontend |
| 4 | PyTorch · OpenCV · ONNX Runtime | DermAI model and heuristic |
| 5 | pytest · Vitest · mypy · ruff | DermAI quality checks |
| 6 | Docker · GitHub Actions · CodeQL | DermAI CI and deployment |
| 7 | C (OpenMP) · Java · Node.js | Coursework |

## Contact

[wilmer.florez07011@gmail.com](mailto:wilmer.florez07011@gmail.com) — feedback on my code and collaboration on backend or data projects are welcome.
