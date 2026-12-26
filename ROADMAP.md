# Toolshop Playwright

## Project Overview

End-to-end test automation framework built with Playwright and TypeScript
for the Practice Software Testing (Toolshop) application.

The project aims to demonstrate professional test automation practices,
scalable architecture, containerization and continuous integration.

## Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | UI and API automation |
| TypeScript | Programming language |
| Node.js | Runtime environment |
| npm | Package management |
| Git & GitHub | Version control |
| Docker | Containerization |
| Docker Compose | Service orchestration |
| GitHub Actions | Pull Request validation and smoke testing |
| Dependabot | Automated dependency update proposals |
| Jenkins | Continuous integration and regression testing |
| Playwright HTML Report | Native test reporting |
| Allure Report | Advanced test reporting |
| MySQL / MariaDB | Database validation (to be confirmed) |
| ESLint & Prettier | Code quality |
| Kubernetes | Container orchestration |

## Architecture Decisions

- Use TypeScript with strict type checking.
- Implement the Page Object Model (POM).
- Separate UI, API and database access layers.
- Use reusable components for shared UI elements.
- Use fixtures for dependency injection and test setup.
- Use models to represent application data.
- Use builders for test data generation.
- Use the Data Access Object (DAO) pattern for database operations.
- Keep tests independent and isolated.
- Manage environment configuration through environment variables.
- Keep credentials and sensitive information outside version control.
- Support local, containerized and CI execution.
- Keep the framework independent of the IDE.
- Prefer user-facing locators and web-first assertions.
- Avoid fixed waits and unnecessary abstractions.

## Project Roadmap

| Stage | Description | Status |
|---|---|---|
| 01 | Environment setup, Git and GitHub | Completed |
| 02 | Playwright and TypeScript initialization | Completed |
| 03 | Framework architecture and coding standards | Pending |
| 04 | Docker installation and fundamentals | Pending |
| 05 | Framework containerization | Pending |
| 06 | Local Toolshop deployment with Docker Compose | Pending |
| 07 | API automation, models and builders | Pending |
| 08 | UI automation, pages, components and fixtures | Pending |
| 09 | Database access, DAO, data management and isolation | Pending |
| 10 | Environment configuration, parallelism and reporting | Pending |
| 11 | GitHub Actions, Pull Request validation and Dependabot | Pending |
| 12 | Jenkins installation and configuration with Docker | Pending |
| 13 | Jenkins pipelines and automated execution | Pending |
| 14 | Remote and distributed execution | Pending |
| 15 | Security, documentation and portfolio preparation | Pending |
| 16 | Kubernetes integration and dynamic Jenkins agents | Pending |

## Execution Strategies

- Local execution with a visible browser or in headless mode.
- Cross-browser execution using Chromium, Firefox and WebKit.
- Containerized execution using Docker.
- Pull Request validation using GitHub Actions.
- Automated regression testing through Jenkins.
- Distributed execution using remote agents.
- Dynamic execution using Kubernetes pods.

## Dependency Management Strategy

- Use a supported Node.js LTS version.
- Pin direct development dependencies to exact versions.
- Keep `package-lock.json` under version control.
- Use `npm ci` for reproducible installations.
- Review dependency updates and release notes regularly.
- Validate updates in dedicated branches.
- Keep Playwright and its browser binaries aligned.
- Keep the Playwright Docker image version aligned with the project.
- Use Dependabot to automate dependency update proposals.
- Validate updates through continuous integration.
- Revert incompatible updates when necessary.

## Continuous Integration Strategy

### GitHub Actions

- Validate Pull Requests.
- Run static type checks and code quality checks.
- Execute smoke tests.
- Publish test reports and failure artifacts.
- Validate dependency update proposals.

### Jenkins

- Execute automated regression suites.
- Run tests in containerized environments.
- Support scheduled and parameterized execution.
- Publish test reports and execution artifacts.
- Support distributed execution through build agents.

## Development Conventions

- Write code and documentation in English.
- Use Conventional Commits.
- Follow consistent naming conventions.
- Avoid hardcoded credentials and environment-specific values.
- Keep documentation updated after each stage.
- Apply KISS, DRY and YAGNI principles.
- Review changes before committing.
- Use Pull Requests for code integration.
- Keep branches focused on a single responsibility.

## Branching Strategy

This project follows a simplified Git Flow strategy with
milestone-based releases.

The goal is to maintain a stable main branch while allowing
continuous development and integration through develop.

### Long-Lived Branches

| Branch | Purpose |
|---|---|
| main | Stable, release-ready code |
| develop | Default branch for development and integration |

### Short-Lived Branches

| Prefix | Purpose | Base Branch | Target Branch |
|---|---|---|---|
| feature/ | New functionality | develop | develop |
| fix/ | Bug fixes | develop | develop |
| docs/ | Documentation updates | develop | develop |
| refactor/ | Code restructuring | develop | develop |
| chore/ | Maintenance and configuration | develop | develop |
| hotfix/ | Critical production fixes | main | main |

### Development Workflow

1. Switch to develop.
2. Pull the latest changes from the remote repository.
3. Create a short-lived branch from develop.
4. Implement and validate the changes.
5. Review the changes before committing.
6. Commit changes using Conventional Commits.
7. Push the branch to GitHub.
8. Open a Pull Request targeting develop.
9. Review and merge the Pull Request.
10. Delete the merged branch.
11. Synchronize the local develop branch.

### Release Workflow

- Create a Pull Request from develop to main at defined milestones.
- Validate all required checks before merging.
- Review and approve the release.
- Merge the Pull Request into main.
- Tag stable releases using Semantic Versioning.
- Document relevant changes and release notes.

### Hotfix Workflow

1. Create a hotfix branch from main.
2. Implement and validate the critical fix.
3. Open a Pull Request targeting main.
4. Review and merge the Pull Request.
5. Tag the patched release.
6. Integrate the fix back into develop.
7. Delete the hotfix branch.

### Branch Naming Convention

Use lowercase letters, hyphens and descriptive names.
Include the corresponding project stage when applicable.

Examples:

- feature/stage-02-playwright-setup
- feature/stage-03-framework-architecture
- feature/stage-05-docker-containerization
- docs/stage-01-branching-strategy
- fix/login-validation
- refactor/api-client
- chore/update-dependencies
- hotfix/authentication-failure

### Commit Convention

Follow Conventional Commits using the project stage as the scope
when applicable.

Format:

    <type>(<scope>): <description>

| Type | Purpose |
|---|---|
| feat | New functionality |
| fix | Bug fixes |
| docs | Documentation changes |
| test | New or updated automated tests |
| refactor | Code restructuring without behavior changes |
| chore | Maintenance and configuration |
| ci | Continuous integration changes |
| build | Build system and dependency changes |
| perf | Performance improvements |
| style | Code formatting changes |
| revert | Revert previous changes |

Examples:

- chore(stage-01): initialize repository
- docs(stage-01): document branching strategy
- feat(stage-02): configure Playwright
- refactor(stage-03): organize framework structure
- build(stage-05): containerize Playwright
- test(stage-07): add product API tests
- test(stage-08): add login UI tests
- feat(stage-09): implement user DAO
- ci(stage-11): configure GitHub Actions
- ci(stage-13): configure Jenkins pipeline

### Pull Request Guidelines

- Keep Pull Requests small and focused.
- Use clear and descriptive titles.
- Describe the purpose of the changes.
- Include relevant validation steps.
- Ensure required checks pass before merging.
- Avoid direct pushes to main and develop.
- Remove short-lived branches after merging.