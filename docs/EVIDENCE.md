# Evidence for every claim in the profile

Rule: if there is no public evidence, it is not published. Last review: 2026-12-24. One claim, marked below, rests on the author's word.

## Technologies

| Technology | Evidence | In the README |
|---|---|---|
| Python, FastAPI, SQLAlchemy, Alembic | DermAI backend; FastAPI also in Vigía and Veraz | Yes |
| PostgreSQL 16, 17, PL/pgSQL | DermAI storage and CI; pgconveyor protocol functions, CI matrix on 16 and 17 | Yes |
| TypeScript, React | DermAI and Vigía frontends | Yes |
| PyTorch, OpenCV, ONNX Runtime, XGBoost | DermAI model, heuristic and browser inference; Veraz networks (PyTorch, OpenCV); Vigía photo classifier (ONNX Runtime) and risk models (XGBoost) | Yes |
| pytest, Vitest, mypy, ruff | DermAI CI; pytest, mypy and ruff in the CI of the other three | Yes |
| Docker, GitHub Actions, CodeQL | DermAI (`docker-compose.yml`, workflows); pgconveyor CI | Yes |
| C (OpenMP), Java, Node.js | Coursework, not public | Yes, labelled as coursework |
| Go, pgx, golangci-lint | pgconveyor client, worker and CI | Yes |
| Linux, MySQL, Prolog | Not shown in a public repository | No |

## Numbers

| Claim | Source |
|---|---|
| 162 Python and 103 frontend tests in CI | DermAI CI run on `main` of 2026-12-24 |
| Model trained on 13 images | DermAI `docs/model.md` and model card |
| Browser and Python agree on ≥ 99 % of pixel labels | DermAI parity tests: ≥ 99 % for the heuristic, ≥ 99.9 % for the model |
| pgconveyor G1 to G7 verified in CI | pgconveyor CI on `main`: `chaos/` (G1, G4, G7), `property/`, the integration tests and the contract vectors; G7 runs on PostgreSQL 17, the rest on 16 and 17 |
| pgconveyor: 7,600 empty jobs per second; a million finished jobs do not slow a claim down | pgconveyor `docs/benchmarks.md`, with machine, method and ranges |
| Vigía: 53 of 59 held-out photos right | Vigía README, "holdout" set: accuracy 0.898 on 59 photos |
| Vigía won a university AI fair in 2026 | **Author's word.** Add a link to the certificate or the announcement when there is one |
| Veraz guarantees | Veraz `tests/test_guarantees.py` and `tests/test_pipeline.py`; CI on Linux and Windows |
| Chronicle and wyrm's hunt: repositories, contributions, streak, stars, languages, contribution calendar | GitHub GraphQL API, read by `.github/workflows/chronicle.yml` each day; the sheet shows the date of the data |

Update this table whenever a number in a drawing changes.
