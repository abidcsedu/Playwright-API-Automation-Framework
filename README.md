# 🧪 Playwright API Automation Framework

[![CI](https://github.com/abidcsedu/Playwright-API-Automation-Framework/actions/workflows/ci.yml/badge.svg)](https://github.com/abidcsedu/Playwright-API-Automation-Framework/actions/workflows/ci.yml)

A focused API testing framework built with **Playwright** and **TypeScript**, targeting the Restful-Booker API.

---

## 🚀 Features

- ✅ **API Testing** — Playwright request-context tests
- ✅ **Typed API Client** — Reusable, strongly-typed request helpers
- ✅ **Data-Driven Tests** — External JSON test data with typed loaders
- ✅ **Tagged Tests** — `@smoke`, `@regression`, `@negative` tags
- ✅ **CI/CD Ready** — GitHub Actions workflow for API tests
- ✅ **TypeScript Strict** — Fully typed with strict mode enabled

---

## 🛠️ Tech Stack

| Category         | Technology              |
| ---------------- | ----------------------- |
| Language         | TypeScript 5.x (strict) |
| Test Framework   | `@playwright/test`      |
| Environment Mgmt | `dotenv`                |
| CI/CD            | GitHub Actions          |
| API Under Test   | [Restful-Booker](https://restful-booker.herokuapp.com) |

---

## 📂 Project Structure

```text
Playwright-API-Automation/
├── .github/
│   └── workflows/
│       └── ci.yml                  # GitHub Actions CI (API tests only)
├── env/
│   └── .env.example                # ✅ Template — safe to commit
├── fixtures/
│   └── bookerTestData.json         # API payload fixtures
├── tests/
│   └── api/
│       └── booker.spec.ts          # CRUD API tests
├── utils/
│   ├── apiClient.ts                # Typed API client helpers
│   ├── constants.ts                # Base URL constants
│   ├── dataLoader.ts               # Generic typed JSON loader
│   ├── helpers.ts                  # Unique data generators
│   └── logger.ts                   # Console logger with levels
├── logs/                           # ❌ Gitignored — generated log files
├── playwright-report/              # ❌ Gitignored — generated reports
├── test-results/                   # ❌ Gitignored — artifacts (if any)
├── .gitignore
├── package.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

---

## ⚙️ Setup

### Prerequisites

- Node.js ≥ 18 (LTS recommended)
- npm ≥ 9

### 1. Clone and install

```bash
git clone <repo-url>
cd Playwright-API-Automation
npm install
```

### 2. Configure environment

```bash
cp env/.env.example env/.env
```

You can also use environment-specific files by setting `ENVIRONMENT` and creating `env/.env.<environment>`.

Example `env/.env`:

```env
BOOKER_BASE_URL=https://restful-booker.herokuapp.com
LOG_LEVEL=DEBUG
```

---

## ▶️ Running Tests

### All tests

```bash
npm run test:all
```

### API tests only

```bash
npm run test:api
```

### By tag

```bash
npm run test:smoke
npm run test:regression
```

### Debug mode

```bash
npm run test:debug
```

### TypeScript check (no test execution)

```bash
npm run tsc:check
```

---

## 📊 Reports

After running tests, open the HTML report:

```bash
npm run test:report
```

The JSON report is at: `playwright-report/test-results.json`

---

## 🏷️ Test Tags

Use tags to run specific subsets of tests:

| Tag           | Tests                          |
| ------------- | ------------------------------ |
| `@smoke`      | Critical path, quick validation|
| `@regression` | Full regression suite          |
| `@negative`   | Negative/error case tests      |

---

## 🔄 CI/CD with GitHub Actions

The workflow at `.github/workflows/ci.yml` runs on push/PR to `main`/`master`.

No secrets are required for the Restful-Booker API.

---

## 🧩 Architecture

### API Client

Reusable helpers live in `utils/apiClient.ts` and encapsulate request logic for the Restful-Booker endpoints.

### Data Loading

```typescript
import { loadTestData } from "../../utils/dataLoader";

interface BookingPayload { /* ... */ }
const data = loadTestData<BookingPayload[]>("fixtures/bookerTestData.json");
```

### Logging

```typescript
import { logger } from "../../utils/logger";

logger.info("Test started");
logger.debug("Response received");
```

---

## 🙌 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Write tests and ensure `npm run tsc:check` passes
4. Run `npm run test:api` to verify your changes
5. Open a pull request

---

## 📬 Contact

For feedback or questions, reach out via GitHub Issues.

⭐ If you found this useful, please star the repository!
