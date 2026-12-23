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
| Git & GitHub | Version control |
| Docker | Containerization |
| Docker Compose | Service orchestration |
| Jenkins | Continuous integration |
| Allure Report | Test reporting |
| MySQL / MariaDB | Database validation |
| ESLint & Prettier | Code quality |
| Kubernetes | Container orchestration |

## Architecture Decisions

- Use TypeScript with strict type checking.
- Implement the Page Object Model (POM).
- Separate UI, API and database access layers.
- Use fixtures for dependency injection and test setup.
- Use builders for test data generation.
- Use DAO for database operations.
- Keep tests independent and isolated.
- Manage environment configuration through environment variables.
- Keep credentials and sensitive information outside version control.
- Support local, containerized and CI execution.
- Use Conventional Commits.
- Keep the framework independent of the IDE.

## Project Roadmap

| Stage | Description | Status |
|---|---|---|
| 01 | Environment setup, Git and GitHub | In Progress |
| 02 | Playwright and TypeScript initialization | Pending |
| 03 | Framework architecture and coding standards | Pending |
| 04 | Docker installation and fundamentals | Pending |
| 05 | Framework containerization | Pending |
| 06 | Local Toolshop deployment with Docker Compose | Pending |
| 07 | API automation, models and builders | Pending |
| 08 | UI automation, pages, components and fixtures | Pending |
| 09 | Database access, data management and isolation | Pending |
| 10 | Environment configuration, parallelism and reporting | Pending |
| 11 | Jenkins installation and configuration with Docker | Pending |
| 12 | Jenkins pipelines and automated execution | Pending |
| 13 | Remote and distributed execution | Pending |
| 14 | Security, documentation and portfolio preparation | Pending |
| 15 | Kubernetes integration and dynamic Jenkins agents | Pending |

## Execution Strategies

- Local execution with a visible browser or in headless mode.
- Containerized execution using Docker.
- Automated execution through Jenkins.
- Distributed execution using remote agents.
- Dynamic execution using Kubernetes pods.

## Development Conventions

- Write code and documentation in English.
- Use Conventional Commits.
- Follow consistent naming conventions.
- Avoid hardcoded credentials and environment-specific values.
- Keep documentation updated after each stage.