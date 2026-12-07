# Evidence for every claim in the profile

Rule: if there is no public evidence, it is not published. Last review: 2026-12-06.

## Technologies

| Technology | Evidence | In the README |
|---|---|---|
| Python, FastAPI, SQLAlchemy, Alembic | DermAI backend | Yes |
| PostgreSQL 16 | DermAI storage and CI integration tests | Yes |
| TypeScript, React | DermAI frontend | Yes |
| PyTorch, OpenCV, ONNX Runtime | DermAI model, heuristic and browser inference | Yes |
| pytest, Vitest, mypy, ruff | DermAI CI | Yes |
| Docker, GitHub Actions, CodeQL | DermAI (`docker-compose.yml`, workflows) | Yes |
| C (OpenMP), Java, Node.js | Coursework, not public | Yes, labelled as coursework |
| Go | Planned job queue | Only under Planned |
| Linux, MySQL, Prolog | Not shown in a public repository | No |

## Numbers

| Claim | Source |
|---|---|
| 149 Python and 100 frontend tests in CI | DermAI CI run on `main` after the 0.2.0 release |
| Model trained on 13 images | DermAI `docs/model.md` and model card |
| Browser and Python agree on ≥ 99 % of pixel labels | DermAI parity tests: ≥ 99 % for the heuristic, ≥ 99.9 % for the model |

Update this table whenever a number in a drawing changes.
