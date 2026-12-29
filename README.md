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

## Current Test Coverage

- **Products** — pagination, filtering by brand and a missing product (404).
- **Authentication** — login, bearer token use, invalid credentials and anonymous access.
- **Carts** — create a temporary cart, add a product, update its quantity and delete the cart.
- **UI** — navigate from the home page to the login page in three browsers.

The suite runs seven API tests and one UI scenario per browser.
The public environment is shared. Each cart test cleans up its own cart.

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

Run these commands in Bash or Git Bash.

```bash
git clone https://github.com/damiansierra/toolshop-playwright.git
cd toolshop-playwright
npm ci
```

Install browsers for local UI tests. API-only runs require no browser installation.

```bash
npx playwright install
```

## API Credentials

The successful login test reads `TOOLSHOP_EMAIL` and `TOOLSHOP_PASSWORD`.
Use the Jane Doe demo account from the
[official account list](https://github.com/testsmith-io/practice-software-testing#default-accounts).
Enter the values at the prompts in the same terminal you will use for testing.

```bash
read -r -p "Toolshop email: " TOOLSHOP_EMAIL
read -r -s -p "Toolshop password: " TOOLSHOP_PASSWORD
echo
export TOOLSHOP_EMAIL TOOLSHOP_PASSWORD
```

The password prompt hides input. The project does not load a `.env` file.
For CI, supply both variables through the runner's secret store.
UI-only, product and cart runs do not require credentials.

If the positive login returns 401, verify the account before retrying.
Repeated failed logins can lock a shared account.

## Test Execution

Run commands from the repository root.

| Command                   | Description                                       |
| ------------------------- | ------------------------------------------------- |
| `npm test`                | Run API tests once and UI tests in three browsers |
| `npm run test:api`        | Run the API suite without a browser               |
| `npm run test:ui`         | Run UI tests in Chromium, Firefox and WebKit      |
| `npm run test:headed`     | Run all tests with visible UI browsers            |
| `npm run test:debug`      | Run tests in debug mode                           |
| `npm run test:ui-mode`    | Open Playwright UI Mode                           |
| `npm run report`          | Open the latest HTML report                       |
| `npm run docker:build`    | Build the Docker image                            |
| `npm run docker:test`     | Run Chromium UI tests in Docker                   |
| `npm run docker:test:all` | Run API and Chromium UI tests in Docker           |

### Local Execution Examples

List tests without running them or select a project, file or title.

```bash
npx playwright test --list
npm test -- --project=chromium
npm run test:api -- tests/api/products.spec.ts
npm run test:ui -- tests/ui/home.spec.ts
npm test -- --grep "should navigate"
npm run test:headed -- --grep "should navigate" --project=chromium
```

### Docker Execution

The image uses Node.js 26 on Debian Slim and Chromium Headless Shell.
Tests run as a non-root user. Start Docker and build the image.

```bash
npm run docker:build
```

Choose one command. The full run forwards both exported credentials to
the container at runtime and runs eight tests. The default runs Chromium only.

```bash
npm run docker:test
npm run docker:test:all
```

To select a specific UI test file, override the container command.

```bash
npm run docker:test -- npm test -- --project=chromium tests/ui/home.spec.ts
```

Rebuild after changing `lib/`, tests, dependencies, configuration or the Dockerfile.
Bind mounts preserve reports and failure artifacts on the host after container removal.
The Docker workflow was verified on Windows with Docker Desktop using Linux containers.

When finished with authenticated runs, clear the variables from your shell.

```bash
unset TOOLSHOP_EMAIL TOOLSHOP_PASSWORD
```

## Code Quality

The project uses [Biome](https://biomejs.dev/) for linting, formatting
and import organization, together with TypeScript for static type checking.

| Command             | Description                                       |
| ------------------- | ------------------------------------------------- |
| `npm run lint`      | Run linting checks                                |
| `npm run format`    | Apply formatting                                  |
| `npm run check`     | Check linting, formatting and import organization |
| `npm run check:fix` | Apply formatting and safe automatic fixes         |
| `npm run typecheck` | Validate TypeScript types                         |
| `npm run quality`   | Run all static quality checks                     |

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

The `api` project runs `tests/api/` against https://api.practicesoftwaretesting.com.
The browser projects run `tests/ui/` against https://practicesoftwaretesting.com.
See the [API documentation](https://api.practicesoftwaretesting.com/api/documentation).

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

Open the latest local or Docker report on the host with `npm run report`.
Expand **Test Steps** for timings and **Attachments** for selected JSON evidence.
Cart cleanup appears under **After Hooks** in the `cartId` fixture.

- Playwright generates an HTML report for each run.
- UI screenshots are captured only on failure. Video is disabled.
- Traces are retained on failure except in `auth.spec.ts`, where tracing is disabled.
- Authentication tests do not attach credentials, tokens or response bodies.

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

- `lib/assertions/` — reusable response checks.
- `lib/builders/` — request payload builders.
- `lib/endpoints/` — HTTP operations for products, authentication and carts.
- `lib/fixtures/` — API dependencies and temporary cart lifecycle.
- `lib/models/` — TypeScript request and response contracts.
- `tests/api/` and `tests/ui/` — API and browser scenarios.
- `playwright.config.ts` — projects, base URLs, reporting and execution settings.

## Project Status

**In development.** Stages 01–05 and 07 are complete. API automation
was completed against the public application while Stage 06 was paused.
Next, resume local Toolshop deployment with Docker Compose.

## Documentation

- [Project Roadmap and Architecture Decisions](./ROADMAP.md)
- [Coding Standards and IDE Configuration](./docs/coding-standards.md)

## Author

[Damian Sierra](https://github.com/damiansierra)
