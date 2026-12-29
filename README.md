# Toolshop Playwright

A test automation framework for [Practice Software Testing](https://practicesoftwaretesting.com/),
designed to demonstrate maintainable, scalable and reliable automated testing
using Playwright and TypeScript.

## Project Goals

- Validate critical business workflows through UI and API testing.
- Implement reusable and maintainable test automation components.
- Validate data persistence using the Data Access Object (DAO) pattern.
- Ensure test isolation and consistent test data management.
- Enable reproducible execution across different environments.
- Maintain consistent coding standards through automated quality checks.
- Integrate automated testing into continuous integration pipelines.
- Provide actionable test reports for failure analysis.

## Technology Stack

| Category                | Technology                         | Status      |
| ----------------------- | ---------------------------------- | ----------- |
| Test Automation         | Playwright                         | Implemented |
| Programming Language    | TypeScript                         | Implemented |
| Runtime                 | Node.js 26 LTS                     | Implemented |
| Package Management      | npm                                | Implemented |
| Reporting               | Playwright HTML Report             | Implemented |
| Code Quality            | Biome                              | Implemented |
| Editor Consistency      | EditorConfig                       | Implemented |
| Containerization        | Docker                             | Implemented |
| Local Deployment        | Docker Compose                     | Planned     |
| Database                | MySQL or MariaDB (to be confirmed) | Planned     |
| Continuous Integration  | GitHub Actions, Jenkins            | Planned     |
| Dependency Management   | Dependabot                         | Planned     |
| Advanced Reporting      | Allure Report                      | Planned     |
| Container Orchestration | Kubernetes                         | Planned     |

## Prerequisites

- Git
- Node.js 26.x LTS
- npm
- Docker Engine 23 or later with Linux containers (for Docker execution)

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

Install Playwright browsers for local test execution:

```bash
npx playwright install
```

## Test Execution

### Available Commands

| Command                | Description                                  |
| ---------------------- | -------------------------------------------- |
| `npm test`             | Run all tests locally in headless mode       |
| `npm run test:headed`  | Run tests with visible browsers              |
| `npm run test:debug`   | Run tests in debug mode                      |
| `npm run test:ui-mode` | Open Playwright UI Mode                      |
| `npm run report`       | Open the latest HTML report                  |
| `npm run docker:build` | Build the Docker image                       |
| `npm run docker:test`  | Run Chromium tests in Docker with bind mounts |

### Local Execution Examples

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

### Docker Execution

The Docker image uses Node.js 26 on Debian Slim and installs Chromium
Headless Shell with its required system dependencies. Tests run as a
non-root user.

Ensure Docker is running before building the image:

```bash
npm run docker:build
```

Run the Chromium test suite:

```bash
npm run docker:test
```

Run a specific test file:

```bash
npm run docker:test -- npm test -- --project=chromium tests/home.spec.ts
```

Open the HTML report on the host:

```bash
npm run report
```

Rebuild the image after modifying tests, dependencies, configuration
files or the Dockerfile.

Reports and failure artifacts are persisted on the host through bind
mounts and remain available after the container is removed.

The Docker execution workflow has been validated on Windows with Docker
Desktop using Linux containers.

## Code Quality

The project uses [Biome](https://biomejs.dev/) for linting, formatting
and import organization, together with TypeScript for static type checking.

| Command                | Description                                       |
| ---------------------- | ------------------------------------------------- |
| `npm run lint`         | Run linting checks                                |
| `npm run format`       | Apply formatting                                  |
| `npm run check`        | Check linting, formatting and import organization |
| `npm run check:fix`    | Apply formatting and safe automatic fixes         |
| `npm run typecheck`    | Validate TypeScript types                         |
| `npm run quality`      | Run all static quality checks                     |

Run static quality checks and the complete test suite before committing:

```bash
npm run quality && npm test
```

For coding conventions, Playwright best practices and optional IDE
integration, see the [Coding Standards](./docs/coding-standards.md).

## Supported Browsers

| Browser  | Local | Docker |
| -------- | ----- | ------ |
| Chromium | Yes   | Yes    |
| Firefox  | Yes   | No     |
| WebKit   | Yes   | No     |

Playwright manages the browser binaries required by the installed
framework version.

## Test Configuration

The current configuration supports parallel execution and different
execution settings for local and CI environments.

| Setting              | Local      | CI         |
| -------------------- | ---------- | ---------- |
| Retries              | 0          | 2          |
| Workers              | Automatic  | 1          |
| Fully parallel       | Enabled    | Enabled    |
| Forbid focused tests | Disabled   | Enabled    |
| Test timeout         | 30 seconds | 30 seconds |
| Assertion timeout    | 5 seconds  | 5 seconds  |

CI settings are enabled when the `CI` environment variable contains
a non-empty value.

## Reports and Failure Analysis

Playwright generates an HTML report after test execution.

```bash
npm run report
```

| Artifact    | Collection Strategy |
| ----------- | ------------------- |
| HTML report | Always              |
| Screenshot  | Only on failure     |
| Trace       | Retain on failure   |
| Video       | Disabled            |

Generated artifacts are excluded from version control.

| Directory            | Purpose                  |
| -------------------- | ------------------------ |
| `playwright-report/` | HTML reports             |
| `test-results/`      | Test execution artifacts |

Local and Docker executions share the same output directories.
Each execution replaces the previous results.

## Dependency Management

The project uses exact versions for direct development dependencies
and a version-controlled `package-lock.json` to support reproducible
installations.

- Use `npm ci` for clean installations.
- Use `npm install` to add or update dependencies.
- Use `npm outdated` to identify available updates.
- Review release notes and compatibility before upgrading dependencies.
- Validate dependency updates through static checks and automated tests.
- Install the corresponding browser binaries after upgrading Playwright.

The project-level `.npmrc` configuration enables exact version saving
by default.

## Project Structure

```text
toolshop-playwright/
├── docs/
│   └── coding-standards.md
├── tests/
│   └── home.spec.ts
├── .dockerignore
├── .editorconfig
├── .gitattributes
├── .gitignore
├── .npmrc
├── biome.json
├── Dockerfile
├── package-lock.json
├── package.json
├── playwright.config.ts
├── README.md
├── ROADMAP.md
└── tsconfig.json
```

## Current Test Coverage

| Feature   | Scenario                                      |
| --------- | --------------------------------------------- |
| Home page | Navigate to the login page from the home page |

## Project Status

**In development**

- Completed: Stage 01 — Environment setup, Git and GitHub.
- Completed: Stage 02 — Playwright and TypeScript initialization.
- Completed: Stage 03 — Framework architecture and coding standards.
- Completed: Stage 04 — Docker installation and fundamentals.
- Completed: Stage 05 — Framework containerization.
- Next: Stage 06 — Local Toolshop deployment with Docker Compose.

## Documentation

- [Project Roadmap and Architecture Decisions](./ROADMAP.md)
- [Coding Standards and IDE Configuration](./docs/coding-standards.md)

## Author

[Damian Sierra](https://github.com/damiansierra)
