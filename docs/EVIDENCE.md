# Evidence for every claim in the profile

Rule: if there is no public evidence, it is not published. Last review: 2026-12-17.

## Technologies

| Technology | Evidence | In the README |
|---|---|---|
| Python, FastAPI, SQLAlchemy, Alembic | DermAI backend | Yes |
| PostgreSQL 16, 17, PL/pgSQL | DermAI storage and CI; pgconveyor protocol functions, CI matrix on 16 and 17 | Yes |
| TypeScript, React | DermAI frontend | Yes |
| PyTorch, OpenCV, ONNX Runtime | DermAI model, heuristic and browser inference | Yes |
| pytest, Vitest, mypy, ruff | DermAI CI | Yes |
| Docker, GitHub Actions, CodeQL | DermAI (`docker-compose.yml`, workflows); pgconveyor CI | Yes |
| C (OpenMP), Java, Node.js | Coursework, not public | Yes, labelled as coursework |
| Go, pgx, golangci-lint | pgconveyor client, worker and CI | Yes |
| Linux, MySQL, Prolog | Not shown in a public repository | No |

## Numbers

| Claim | Source |
|---|---|
| 149 Python and 100 frontend tests in CI | DermAI CI run on `main` after the 0.2.0 release |
| Model trained on 13 images | DermAI `docs/model.md` and model card |
| Browser and Python agree on ≥ 99 % of pixel labels | DermAI parity tests: ≥ 99 % for the heuristic, ≥ 99.9 % for the model |
| pgconveyor G2, G3, G5, G6 verified in CI on PostgreSQL 16 and 17 | pgconveyor CI on `main`: `TestEnqueueInRolledBackTransactionLeavesNoJobAndNoNotification`, `TestStaleAttemptIsFencedOff`, `TestFailDiscardsAfterMaxAttemptsKeepingEveryError`, `TestEnqueueConcurrentSameKeyCreatesOneJob` and the contract vectors |
| pgconveyor: no benchmarks yet | Stated as a limitation; no throughput figure is published until the M4 benchmarks exist |

| Chronicle and wyrm's hunt: repositories, contributions, streak, stars, languages, contribution calendar | GitHub GraphQL API, read by `.github/workflows/chronicle.yml` each day; the sheet shows the date of the data |

Update this table whenever a number in a drawing changes.
