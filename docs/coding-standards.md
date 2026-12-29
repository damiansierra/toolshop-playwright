# Coding Standards

These guidelines define the coding conventions and development practices
for the Toolshop Playwright framework.

## Naming Conventions

| Element               | Convention       | Example                    |
| --------------------- | ---------------- | -------------------------- |
| Directories           | kebab-case       | `account-settings/`        |
| Files                 | kebab-case       | `product-details.page.ts`  |
| Classes               | PascalCase       | `ProductDetailsPage`       |
| Interfaces            | PascalCase       | `CreateUserRequest`        |
| Type aliases          | PascalCase       | `UserRole`                 |
| Methods               | camelCase        | `addToCart()`              |
| Functions             | camelCase        | `generateEmail()`          |
| Variables             | camelCase        | `productName`              |
| Parameters            | camelCase        | `userId`                   |
| Boolean variables     | Descriptive name | `isVisible`, `hasProducts` |
| Shared constants      | UPPER_SNAKE_CASE | `MAX_LOGIN_ATTEMPTS`       |
| Environment variables | UPPER_SNAKE_CASE | `BASE_URL`                 |

### File Naming

Use the `name.responsibility.ts` convention where applicable.

| Responsibility | Example                 |
| -------------- | ----------------------- |
| Test           | `login.spec.ts`         |
| Page Object    | `login.page.ts`         |
| Component      | `header.component.ts`   |
| Fixture        | `pages.fixture.ts`      |
| Model          | `user.model.ts`         |
| Builder        | `user.builder.ts`       |
| API client     | `products.api.ts`       |
| Assertions     | `auth.assertions.ts`    |
| DAO            | `user.dao.ts`           |
| Configuration  | `environment.config.ts` |
| Constants      | `roles.constants.ts`    |
| Utilities      | `date.utils.ts`         |
| Type           | `user-table.type.ts`    |

## Formatting

| Setting              | Value           |
| -------------------- | --------------- |
| Indentation          | 2 spaces        |
| Preferred line width | 100 characters  |
| JavaScript/TS quotes | Single          |
| Semicolons           | Always          |
| Trailing commas      | Where supported |
| Line endings         | LF              |
| Encoding             | UTF-8           |
| Final newline        | Required        |

Formatting is defined in `biome.json` and `.editorconfig`.
Git normalizes text file line endings through `.gitattributes`.

## TypeScript Guidelines

- Prefer `const` and use `let` only when reassignment is required.
- Avoid `var` and unnecessary use of `any`.
- Use `unknown` for values of uncertain types and narrow them before use.
- Use `readonly` for properties that should not be reassigned.
- Prefer named exports for framework modules.
- Use `import type` for type-only imports.
- Define explicit return types for public methods and exported functions.
- Use type inference for straightforward local variables.
- Prefer interfaces for object contracts.
- Use type aliases for unions and type compositions.
- Handle potentially undefined values when accessing indexed collections.
- Avoid unnecessary type assertions and non-null assertions.

## Playwright Guidelines

### Locators

- Prefer user-facing locators such as `getByRole()` and `getByLabel()`.
- Use `getByTestId()` when a stable testing contract is appropriate.
- Use exact matching when required by the expected behavior.
- Avoid brittle CSS selectors and XPath expressions.
- Avoid positional selectors unless the position is part of the requirement.

### Synchronization and Assertions

- Use Playwright's built-in auto-waiting capabilities.
- Prefer web-first assertions.
- Avoid hardcoded waits and redundant synchronization.
- Avoid forced interactions unless technically justified.
- Await asynchronous Playwright operations.
- Validate observable application behavior.

Prefer:

```typescript
await expect(loginButton).toBeVisible();
```

Avoid:

```typescript
expect(await loginButton.isVisible()).toBe(true);
```

### Test Design

- Start test titles with `should` followed by the expected behavior.
- Validate one primary behavior per test.
- Group related assertions within the same scenario.
- Follow the Arrange, Act, Assert pattern when appropriate.
- Keep tests independent of execution order.
- Use deterministic test data and reliable cleanup mechanisms.
- Describe every functional step in API and UI tests, including simple scenarios.
- Prefer `test.step()` with a short English title. Otherwise, use a brief English comment.
- Avoid committed focused tests and unjustified skipped tests.

### API Testing

- Keep HTTP calls in API clients and business expectations in tests.
- Preserve API field names in request and response models.
- Treat parsed JSON as `unknown` until runtime checks establish its shape.
- Distinguish missing properties from properties that allow `null`.
- Check the exact status when the contract specifies it, including negative cases.
- Validate the response media type and relevant fields before using the data.
- Reuse contract assertions and keep builders free of I/O.
- Select existing data dynamically and modify only resources created by the test.
- Register cleanup in a fixture and verify the cleanup response.
- Keep credentials, tokens and personal data out of logs, attachments and traces.

### Comments

- Write comments in English.
- Keep comments short, concise and relevant.
- Explain non-obvious decisions and technical constraints.
- Avoid repeating self-explanatory code or `test.step()` descriptions.
- Remove obsolete comments and commented-out code.

## IDE Integration

Editor integration is optional. Use the project's local Biome installation
to keep editor behavior consistent with command-line checks.

### IntelliJ IDEA

1. Install the official Biome plugin published by `biomejs`.
2. Open **Settings → Languages & Frameworks → Biome**.
3. Select **Automatic Biome configuration**.
4. Enable the following options:
   - Enable LSP-based code formatting
   - Run format on save
   - Run safe fixes on save
   - Sort import on save

5. Open **Settings → Tools → Actions on Save**.
6. Disable overlapping formatting and import optimization actions
   for files managed by Biome.

### Visual Studio Code

Install the official [Biome extension](https://marketplace.visualstudio.com/items?itemName=biomejs.biome)
and merge the following settings into your workspace configuration:

```json
{
  "[typescript]": {
    "editor.defaultFormatter": "biomejs.biome",
    "editor.formatOnSave": true,
    "editor.codeActionsOnSave": {
      "source.fixAll.biome": "explicit",
      "source.organizeImports.biome": "explicit"
    }
  }
}
```

## References

- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [TypeScript Compiler Options](https://www.typescriptlang.org/tsconfig/)
- [Biome Editor Integration](https://biomejs.dev/configuration/editors/)
- [Biome Playwright Rules](https://biomejs.dev/linter/domains/#playwright)
