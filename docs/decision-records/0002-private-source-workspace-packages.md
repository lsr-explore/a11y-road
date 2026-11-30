# ADR-002: Private source-only workspace packages

## Status

Accepted

## Date

2026-11-30

## Context

A11y Road uses `a11y-kit` and `a11y-ui` from the same pnpm workspace. The
Next.js app can compile both libraries as part of its build.

## Decision

Keep both libraries private and source-only. Declare them as `workspace:*`
dependencies of the app and consume them through their public package entry
points. Each library declares its own dependencies and React peer dependencies
as needed.

## Consequences

The app build compiles the library source. Other consumers in the workspace
need a toolchain that can compile TypeScript. Revisit packaging if either
library needs to be distributed outside the workspace.

## Alternatives considered

Separate builds could provide compiled `dist` output for consumers outside the
workspace. This would add build and release steps for distribution.
