# AGENTS.md

## Cursor Cloud specific instructions

### Project overview

Finance Dashboard — a full-stack app (FastAPI backend + Next.js frontend) for real-time stock data via Yahoo Finance (`yfinance`). No database, no API key required. See `README.md` for full details.

### Services

| Service | Dir | Port | Dev command |
|---------|-----|------|-------------|
| Backend | `backend/` | 8000 | `cd backend && uv run uvicorn app.main:app --reload --port 8000` |
| Frontend | `frontend/` | 3000 | `cd frontend && pnpm dev` |

### Non-obvious caveats

- **Missing `frontend/lib/` directory**: The repo ships without `frontend/lib/utils.ts` and `frontend/lib/format.ts` (standard shadcn/ui utilities). These must exist for the frontend to compile. If missing, create them — `utils.ts` exports `cn()` (clsx + tailwind-merge), and `format.ts` exports `formatCurrency`, `formatNumber`, `formatCompactCurrencyTBM`, `formatFinancialValue`.
- **Google Fonts blocked in sandbox**: The original `layout.tsx` uses `next/font/google` (Geist fonts). In restricted-network environments, switch to the local `geist` npm package (`import { GeistSans } from "geist/font/sans"`) to avoid font download failures that crash SSR.
- **pnpm build scripts warning**: After `pnpm install`, you'll see a warning about ignored build scripts for `@tailwindcss/oxide`, `sharp`, `unrs-resolver`. The frontend still builds and runs correctly in dev mode without approving them.
- **Backend `app.main:app` path**: The FastAPI app module path is `app.main:app` (not `src.app.main:app`) because the `pyproject.toml` package structure maps `src/app` → `app`.
- **Linting**: Frontend lint: `cd frontend && pnpm lint`. Backend has no configured linter — verify via `uv run python -c "from app.main import app"`.
- **No automated test suites**: Neither the backend nor frontend has test files. Verify correctness by running the services and testing API endpoints manually.
- **External network required**: The backend fetches live data from Yahoo Finance. In sandboxed/restricted-network environments, API calls will fail with curl connection errors. The app stack itself works — only the external data source is unreachable.
