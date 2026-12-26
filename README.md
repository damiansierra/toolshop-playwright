# Toolshop Playwright

A test automation project for [Practice Software Testing](https://practicesoftwaretesting.com/),
designed to demonstrate maintainable, scalable and reliable automated testing
using Playwright and TypeScript.

## Project Goals

- Validate critical business workflows through UI and API testing.
- Implement reusable and maintainable test automation components.
- Validate data persistence using the Data Access Object (DAO) pattern.
- Ensure test isolation and consistent test data management.
- Enable reproducible execution across different environments.
- Integrate automated testing into continuous integration pipelines.
- Provide actionable test reports for failure analysis.

## Technology Stack

| Category | Technology | Status |
|---|---|---|
| Test Automation | Playwright | Implemented |
| Programming Language | TypeScript | Implemented |
| Runtime | Node.js 26 LTS | Implemented |
| Package Management | npm | Implemented |
| Reporting | Playwright HTML Report | Implemented |
| Code Quality | ESLint, Prettier | Planned |
| Database | MySQL or MariaDB (to be confirmed) | Planned |
| Containerization | Docker, Docker Compose | Planned |
| Continuous Integration | GitHub Actions, Jenkins | Planned |
| Dependency Management | Dependabot | Planned |
| Advanced Reporting | Allure Report | Planned |
| Container Orchestration | Kubernetes | Planned |

## Prerequisites

- Git
- Node.js 26.x LTS
- npm

Verify the installed versions:

```bash
node --version
npm --version
```

## Installation

Clone the repository:

```bash
git clone https://github.com/damiansierra/toolshop-playwright.git
cd toolshop-playwright
```

Install project dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

## Test Execution

### Available Commands

| Command | Description |
|---|---|
| `npm test` | Run all tests in headless mode |
| `npm run test:headed` | Run tests with visible browsers |
| `npm run test:debug` | Run tests in debug mode |
| `npm run test:ui-mode` | Open Playwright UI Mode |
| `npm run typecheck` | Validate TypeScript types |
| `npm run report` | Open the latest HTML report |

### Execution Examples

Run tests in Chromium:

```bash
npm test -- --project=chromium
```

Run a specific test file:

```bash
npm test -- tests/home.spec.ts
```

Run tests matching a title:

```bash
npm test -- --grep "should navigate"
```

Run a specific test in headed mode using Chromium:

```bash
npm run test:headed -- --grep "should navigate" --project=chromium
```

List available tests without executing them:

```bash
npx playwright test --list
```

## Supported Browsers

- Chromium
- Firefox
- WebKit

Playwright manages the browser binaries required by the installed
framework version.

## Test Configuration

The current configuration supports parallel execution and different
execution settings for local and CI environments.

| Setting | Local | CI |
|---|---|---|
| Retries | 0 | 2 |
| Workers | Automatic | 1 |
| Fully parallel | Enabled | Enabled |
| Forbid focused tests | Disabled | Enabled |
| Test timeout | 30 seconds | 30 seconds |
| Assertion timeout | 5 seconds | 5 seconds |

CI settings are enabled when the `CI` environment variable contains
a non-empty value.

## Reports and Failure Analysis

Playwright generates an HTML report after test execution.

```bash
npm run report
```

The following artifacts are configured:

| Artifact | Collection Strategy |
|---|---|
| HTML report | Always |
| Screenshot | Only on failure |
| Trace | Retain on failure |
| Video | Disabled |

Generated artifacts are excluded from version control.

| Directory | Purpose |
|---|---|
| `playwright-report/` | HTML reports |
| `test-results/` | Test execution artifacts |

## Dependency Management

The project uses exact versions for direct development dependencies
and a version-controlled `package-lock.json` to support reproducible
installations.

- Use `npm ci` for clean installations.
- Use `npm install` to add or update dependencies.
- Use `npm outdated` to identify available updates.
- Review release notes before upgrading dependencies.
- Validate dependency updates through automated tests.
- Install the corresponding browser binaries after upgrading Playwright.

The project-level `.npmrc` configuration enables exact version saving
by default.

## Project Structure

```text
toolshop-playwright/
├── tests/
│   └── home.spec.ts
├── .gitignore
├── .npmrc
├── package-lock.json
├── package.json
├── playwright.config.ts
├── README.md
├── ROADMAP.md
└── tsconfig.json
```

## Current Test Coverage

| Feature | Scenario |
|---|---|
| Home page | Navigate to the login page from the home page |

## Project Status

**In development**

- Completed: Stage 01 — Environment setup, Git and GitHub.
- Completed: Stage 02 — Playwright and TypeScript initialization.
- Next: Stage 03 — Framework architecture and coding standards.

## Documentation

- [Project Roadmap and Architecture Decisions](./ROADMAP.md)

## Author

[Damian Sierra](https://github.com/damiansierra)