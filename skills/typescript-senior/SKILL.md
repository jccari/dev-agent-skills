---
name: typescript-senior
description: "Trigger: TypeScript, TS, senior TypeScript code, type-safe code. Enforce senior-level TypeScript practices: strict types, no any, explicit error handling, small functions, and clean abstractions."
license: Apache-2.0
metadata:
  author: "jccari"
  version: "1.0.0"
---

# Skill: TypeScript Senior

## Activation Contract

Load this skill when:
- Writing or reviewing TypeScript code.
- The user asks for senior-level TypeScript quality.
- The task touches types, interfaces, functions, classes, error handling, or async flows.

## Hard Rules

- **No `any`**. Use `unknown` when the type is truly unknown, then narrow with type guards or validation schemas. Prefer generics over `any` for reusable code.
- **Prefer `readonly` and immutability**. Use `readonly`, `Readonly<T>`, and avoid mutating function arguments.
- **Explicit return types on public APIs**. Functions exported from modules should declare return types when inference is not obvious.
- **No magic values**. Replace literal numbers/strings with named constants or enums.
- **Small functions**. One responsibility; early returns; max ~20 lines when possible.
- **No implicit type assertions**. Avoid `as` unless strictly necessary; favor type guards and schema validation.
- **Strict error handling**. Do not swallow errors. Use typed errors or `Result<T, E>` patterns when the team adopts them.
- **Prefer `===` and explicit comparisons**. No loose equality.
- **Avoid nested callbacks**. Use async/await and flatten control flow.

## Decision Gates

| Situation | Decision |
|---|---|
| Need a flexible type | Use `unknown` + narrowing, or a generic, never `any`. |
| Need optional field | Prefer `T \| undefined` over `null` unless domain requires `null`. |
| Need error propagation | Throw typed errors or return `Result`; do not return `null` on failure silently. |
| Need shared shape | Use `interface` for public contracts, `type` for unions, mapped types, or aliases. |
| Need runtime validation | Use Zod, io-ts, or an equivalent schema; do not trust external input types. |
| Need configuration object | Use an options object for 3+ arguments; make the object `readonly`. |

## Execution Steps

1. Read the existing code style in the target files before editing.
2. Apply type narrowing and schema validation for data coming from external boundaries.
3. Replace `any` with `unknown` + guards or with a precise type.
4. Extract magic values into constants or enums.
5. Refactor nested conditionals into early returns or helper functions.
6. Add explicit return types to exported functions when inference is not immediate.
7. Run `type-check` and tests after changes.

## Output Contract

Return:
- Modified files.
- A short note if `any` was removed or replaced.
- Confirmation that `type-check` and tests still pass (or what failed).

## References

- `assets/examples.ts` — before/after code snippets.
