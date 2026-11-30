# ADR-004: Keep the current AI crawler policy

## Status

Accepted

## Date

2026-11-30

## Context

The public tutorial can be crawled for AI search and training under the current
`robots.txt` rules. AI training is acceptable. The concern is excessive request
volume, and we have no measurements showing that crawler traffic warrants
limits.

## Decision

Keep the current crawler rules and skip publishing `llms.txt`. The separate
[demo indexing decision](0003-demo-site-indexing.md) continues to apply to
the fictional clinic.

## Consequences

The public tutorial remains available to training and search crawlers, which
can add requests and bandwidth. There is no separate AI-specific index to
maintain. If crawler traffic becomes material, identify the bots and routes
responsible and consider targeted limits at the hosting layer.

## Alternatives considered

Blocking named training crawlers could reduce requests from those that honor
`robots.txt`. Adding `llms.txt` would provide a curated index for tools that
use it and would add another document to maintain.
