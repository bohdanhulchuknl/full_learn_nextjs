# L02 — TypeScript Fundamentals

## Learning objectives

By the end, the student can:

- Describe a data model with types and interfaces.
- Use unions and narrowing to represent a finite set of states.
- Use generics without falling back to `any`.
- Apply utility types to derive focused input and output shapes.
- Use type guards for values of type `unknown`.
- Distinguish compile-time type checking from runtime validation.

## Version and documentation context

- Checked on: 2026-12-28
- Project versions: TypeScript version is not yet installed or pinned in this repository.
- Official resources:
  - [TypeScript Handbook — Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
  - [TypeScript Handbook — Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
  - [TypeScript Handbook — Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
  - [TypeScript Handbook — Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
  - [TypeScript — TypeScript in 5 Minutes](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html)

Do not assume a TypeScript version before the project install. Use the project's actual compiler and lockfile after setup.

## Prerequisites

- L01 passed.
- Node.js and pnpm available in the terminal.
- Basic JavaScript syntax and an ability to run a local command.

## Learning context

TypeScript exists because JavaScript values are checked at runtime, while many defects can be detected earlier while source code is analyzed. In a Next.js and SaaS codebase, shared types reduce mismatches between components, API contracts, forms, database records, and server responses.

Types improve maintainability and developer feedback. They do not validate external data by themselves. Runtime input from users, JSON APIs, environment variables, and databases must still be treated as untrusted.

This lab is intentionally small and framework-independent. It builds the vocabulary needed for Next.js props, Server/Client Component contracts, Server Actions, and API validation in later laboratories.

## Core concepts and internal mechanics

### Types and interfaces

A type describes the shape or permitted values of a JavaScript value. An interface is especially useful for describing an object contract.

```ts
interface Task {
  id: string;
  title: string;
  done: boolean;
}

type TaskStatus = "todo" | "in-progress" | "done";
```

TypeScript derives many simple types automatically through inference:

```ts
const retries = 3; // inferred as number
```

Do not add explicit annotations to every local variable. Add them where they express an important contract or where inference would be ambiguous.

### Union types and narrowing

A union is a value that may belong to one of several listed types or variants:

```ts
type Status = "todo" | "in-progress" | "done";

function describeStatus(status: Status): string {
  switch (status) {
    case "todo":
      return "Not started";
    case "in-progress":
      return "In progress";
    case "done":
      return "Completed";
  }
}
```

The union makes `"paused"` invalid even though `"paused"` is also a string. Its allowed domain is intentionally the three listed values, not every string.

Narrowing uses control flow, operators, or guards to reduce an unknown or union type to a usable, safer type:

```ts
function formatStatus(status: Status | null): string {
  if (status === null) {
    return "Unknown";
  }

  return status;
}
```

### Generics

A generic preserves a relationship between type parameters while remaining reusable:

```ts
function findById<T extends { id: string }>(
  items: T[],
  id: string,
): T | undefined {
  return items.find((item) => item.id === id);
}
```

The function works with several object shapes, while `T` guarantees that the returned item belongs to the input item shape. `T extends { id: string }` requires that each item has a string `id`.

`any` should not be used as a shortcut for a generic or unknown value. `any` disables checking for that value. `unknown` requires a runtime check or narrowing before use.

### Utility types

Utility types derive a new type from an existing one:

```ts
type TaskSummary = Pick<Task, "id" | "title">;
type TaskUpdate = Partial<Pick<Task, "title" | "done">>;
```

`Pick` selects fields. `Partial` makes the selected fields optional. These types are compile-time descriptions and do not validate incoming objects.

### Type guards

A type guard asserts the result of a runtime check:

```ts
function isString(value: unknown): value is string {
  return typeof value === "string";
}

function printLength(value: unknown): void {
  if (isString(value)) {
    console.log(value.length);
  }
}
```

Inside the `if`, TypeScript narrows `value` to `string`. The guard is useful only if the runtime logic correctly checks the real value.

For a task object, a guard should verify the object, required fields, field types, and status value. A plain `value as Task` assertion does not perform that validation.

## Architecture / data flow

```text
External/runtime value
  -> unknown
  -> type guard / runtime validation
  -> narrowed application value
  -> component, server, or service code
  -> inferred/declared return type
```

TypeScript proves the second half of this flow only after runtime validation establishes the shape.

## Small demonstrations

### Union versus `string`

```ts
type Status = "todo" | "in-progress" | "done";

const status: Status = "todo";
const arbitraryStatus: string = "paused";
```

The union documents and enforces a finite state domain. A plain `string` permits future states without compiler feedback, even if the application only supports three.

### Assertion versus guard

```ts
function asTask(value: unknown): Task {
  return value as Task;
}

function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const task = value as Record<string, unknown>;
  return (
    typeof task.id === "string"
    && typeof task.title === "string"
    && typeof task.done === "boolean"
  );
}
```

The assertion is not evidence that the value has the required shape. The guard contains the runtime evidence, although a production implementation should also validate the status if it is part of `Task`.

## Best practices and anti-patterns

- Use `unknown` at an untrusted boundary, then narrow with explicit checks.
- Use unions for intentionally finite values instead of arbitrary strings.
- Keep guards small enough to explain and test.
- Prefer inference for unambiguous locals.
- Prefer generic relationships over duplicate function implementations.
- Do not use `any` merely to silence compiler errors.
- Do not claim runtime validation based only on a type assertion.
- Add `strict` compiler checking where possible.

Official TypeScript documentation distinguishes compile-time checking from runtime behavior. These engineering practices support that distinction.

## Knowledge check

1. When is `unknown` safer than `any`, and what must happen before an `unknown` value is used as a specific type?
2. What does a union restrict, and what does narrowing prove?
3. What does `T` preserve in a generic function?
4. How does a type guard differ from `value as Task`?

Answer the questions before starting implementation. Then wait for the first practical step.

Record the student's answers and any coach clarification in the knowledge-check section of the L02 notes as they are given. The student does not need to re-enter answers already provided in chat.

## Practical handoff

Complete the L02 tasks in [the laboratory README](../../labs/phase-01-foundation/L02-typescript-fundamentals/README.md). Write the implementation yourself, run the available compiler/check command, record the evidence, and create a Git commit for L02.
