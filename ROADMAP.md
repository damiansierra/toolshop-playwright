# Toolshop Playwright — Roadmap

This document defines the project's implementation stages, architectural
decisions and Git workflow.

For installation, execution and available commands, see the [README](./README.md).

## Project Roadmap

| Stage | Description                                            | Status    |
| ----- | ------------------------------------------------------ | --------- |
| 01    | Environment setup, Git and GitHub                      | Completed |
| 02    | Playwright and TypeScript initialization               | Completed |
| 03    | Framework architecture and coding standards            | Completed |
| 04    | Docker installation and fundamentals                   | Completed |
| 05    | Framework containerization                             | Completed |
| 06    | Local Toolshop deployment with Docker Compose          | Paused    |
| 07    | API automation, models and builders                    | Completed |
| 08    | UI automation, pages, components and fixtures          | Pending   |
| 09    | Database access, DAO, data management and isolation    | Pending   |
| 10    | Environment configuration, parallelism and reporting   | Pending   |
| 11    | GitHub Actions, Pull Request validation and Dependabot | Pending   |
| 12    | Jenkins installation and configuration with Docker     | Pending   |
| 13    | Jenkins pipelines and automated execution              | Pending   |
| 14    | Remote and distributed execution                       | Pending   |
| 15    | Security, documentation and portfolio preparation      | Pending   |
| 16    | Kubernetes integration and dynamic Jenkins agents      | Pending   |

Stage 07 was completed against the public API while Stage 06 was paused.
Resume Stage 06 next and verify the same scenarios against the local deployment.

## Architecture Decisions

The framework follows a layer-based architecture organized by technical
responsibility. As the project grows, individual layers may be subdivided
by business domain to support a hybrid architecture.

### Design Principles

- Apply KISS, DRY and YAGNI.
- Favor composition over inheritance.
- Separate test scenarios from reusable framework code.
- Keep tests independent, deterministic and isolated.
- Introduce abstractions only when justified by actual requirements.
- Keep the framework independent of the IDE and execution environment.

### Target Architecture

The following structure represents the planned framework architecture.
Directories will be introduced incrementally during their corresponding stages.

```text
lib/
├── assertions/
├── builders/
├── components/
├── config/
├── constants/
├── db/
│   ├── dao/
│   └── types/
├── endpoints/
├── fixtures/
├── models/
├── pages/
└── utils/

tests/
├── api/
├── integration/
└── ui/
```

### Layer Responsibilities

| Directory            | Responsibility                                  |
| -------------------- | ----------------------------------------------- |
| `lib/assertions/`    | Reusable response and contract assertions       |
| `lib/builders/`      | Test data construction                          |
| `lib/components/`    | Reusable UI components                          |
| `lib/config/`        | Application and environment configuration       |
| `lib/constants/`     | Shared constant values                          |
| `lib/db/dao/`        | Database access operations                      |
| `lib/db/types/`      | Database-specific type definitions              |
| `lib/endpoints/`     | API clients and HTTP operations                 |
| `lib/fixtures/`      | Dependency injection, setup and teardown        |
| `lib/models/`        | Application data structures and API contracts   |
| `lib/pages/`         | Page objects and UI interactions                |
| `lib/utils/`         | Generic utilities independent of business logic |
| `tests/api/`         | API test scenarios                              |
| `tests/integration/` | Cross-layer integration scenarios               |
| `tests/ui/`          | User interface test scenarios                   |

### Dependency Guidelines

- Tests orchestrate scenarios and validate expected behavior.
- Page objects encapsulate UI interactions and compose reusable components.
- Fixtures manage dependencies and resource lifecycles.
- Models remain independent of Playwright.
- Builders construct data without performing network or database operations.
- API clients and DAOs encapsulate their respective communication mechanisms.
- Framework modules must not depend on test specifications.

### Technical Decisions

- Use TypeScript with strict type checking.
- Run API tests once in a browser-independent project with its own base URL.
- Inject `APIRequestContext` into API clients and return `APIResponse` for assertions.
- Use test-scoped fixtures to isolate HTTP sessions and clean up temporary carts.
- Implement the Page Object Model (POM) using reusable components.
- Use Playwright fixtures for dependency management.
- Use the Data Access Object (DAO) pattern for database operations.
- Centralize environment-specific configuration.
- Keep credentials and sensitive information outside version control.
- Use Biome for linting, formatting and import organization.
- Maintain independent TypeScript type checking.

See the [Coding Standards](./docs/coding-standards.md) for implementation
guidelines and naming conventions.

## Continuous Integration Strategy

| Technology     | Responsibility                                          |
| -------------- | ------------------------------------------------------- |
| GitHub Actions | Pull Request validation, quality checks and smoke tests |
| Dependabot     | Automated dependency update proposals                   |
| Jenkins        | Scheduled and parameterized regression execution        |
| Docker         | Reproducible and isolated execution environments        |
| Kubernetes     | Dynamic Jenkins agents and distributed execution        |
| Allure Report  | Advanced reporting and execution history                |

## Branching Strategy

The project follows a simplified Git Flow strategy with milestone-based
releases and Pull Request integration.

### Long-Lived Branches

| Branch    | Purpose                                        |
| --------- | ---------------------------------------------- |
| `main`    | Stable, release-ready code                     |
| `develop` | Default branch for development and integration |

### Short-Lived Branches

| Prefix      | Purpose                       | Base Branch | Target Branch |
| ----------- | ----------------------------- | ----------- | ------------- |
| `feature/`  | New functionality             | `develop`   | `develop`     |
| `fix/`      | Bug fixes                     | `develop`   | `develop`     |
| `docs/`     | Documentation updates         | `develop`   | `develop`     |
| `refactor/` | Code restructuring            | `develop`   | `develop`     |
| `chore/`    | Maintenance and configuration | `develop`   | `develop`     |
| `hotfix/`   | Critical production fixes     | `main`      | `main`        |

### Branch Naming

Use lowercase letters, hyphens and descriptive names.
Include the project stage when applicable.

- `feature/stage-03-framework-architecture`
- `docs/stage-01-branching-strategy`
- `fix/login-validation`
- `hotfix/authentication-failure`

### Development Workflow

1. Synchronize the local `develop` branch.
2. Create a short-lived branch from `develop`.
3. Implement changes and update relevant documentation.
4. Run quality checks and automated tests.
5. Review, commit and push the changes.
6. Open a Pull Request targeting `develop`.
7. Review and integrate using Squash and Merge.
8. Synchronize `develop` and verify the integration.
9. Remove the short-lived branch.

Avoid direct pushes to `main` and `develop`.

### Squash and Merge

Short-lived development branches are integrated into `develop` using
Squash and Merge to maintain a concise integration history.

Each Pull Request produces a single commit on the target branch.
The resulting commit message must follow Conventional Commits.

Because the squash commit has a different identity from the original
commits, Git may consider the local feature branch unmerged.

### Branch Cleanup

Confirm that the Pull Request was merged in GitHub and synchronize
the local integration branch:

```bash
git switch develop
git pull --ff-only origin develop
git status -sb
git log --oneline -5
```

Verify that the squash commit is present in `develop` and that the
local feature branch contains no additional unintegrated changes.

When both branches are expected to have identical contents, compare them:

```bash
git diff develop feature/stage-03-framework-architecture
```

An empty result confirms identical tracked file contents. If differences
exist, review them before deleting the branch.

Attempt standard branch deletion:

```bash
git branch -d feature/stage-03-framework-architecture
```

If Git rejects the deletion after a squash merge, use forced deletion
only after verifying that all intended changes were integrated and
no local work would be lost:

```bash
git branch -D feature/stage-03-framework-architecture
```

Delete the remote feature branch through GitHub if necessary.
Remove stale remote-tracking references and verify the remaining branches:

```bash
git fetch origin --prune
git branch -a
```

Replace the example branch name with the branch being cleaned up.

### Release Workflow

1. Open a Pull Request from `develop` to `main` at a defined milestone.
2. Validate the release and review the changes.
3. Merge the Pull Request while preserving branch history.
4. Tag the release using Semantic Versioning.
5. Publish the release notes.

### Hotfix Workflow

1. Create a hotfix branch from `main`.
2. Implement and validate the fix.
3. Integrate the fix into `main` through a Pull Request.
4. Tag the patched release.
5. Integrate the fix back into `develop`.
6. Verify both integrations and remove the hotfix branch.

## Commit Convention

Follow Conventional Commits using the project stage as the scope
when applicable.

```text
<type>(<scope>): <description>
```

| Type       | Purpose                                |
| ---------- | -------------------------------------- |
| `feat`     | New functionality                      |
| `fix`      | Bug fixes                              |
| `docs`     | Documentation changes                  |
| `test`     | New or updated automated tests         |
| `refactor` | Restructuring without behavior changes |
| `chore`    | Maintenance and configuration          |
| `ci`       | Continuous integration changes         |
| `build`    | Build system and dependency changes    |
| `perf`     | Performance improvements               |
| `style`    | Code formatting changes                |
| `revert`   | Revert previous changes                |

Examples:

- `chore(stage-03): establish framework architecture and coding standards`
- `build(stage-05): containerize Playwright`
- `test(stage-07): add product API tests`
- `ci(stage-11): configure GitHub Actions`

## Pull Request Guidelines

- Keep Pull Requests small and focused.
- Use descriptive titles following Conventional Commits.
- Describe the purpose and scope of the changes.
- Include relevant validation steps and results.
- Ensure required checks pass before merging.
- Update documentation when applicable.

## Related Documentation

- [Project Overview and Setup](./README.md)
- [Coding Standards and IDE Configuration](./docs/coding-standards.md)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)
