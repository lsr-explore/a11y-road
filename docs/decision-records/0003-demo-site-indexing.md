# ADR-003: Exclude the fictional clinic from search indexing

## Status

Accepted

## Date

2026-11-30

## Context

Maple Valley Health is a fictional clinic and teaching demo. Some pages
intentionally contain accessibility issues. Search visitors could encounter
the clinic without the tutorial context or mistake it for a real provider.

## Decision

Set `noindex, follow` on the entire Maple Valley Health route group, including
the booking flow and accessibility statement. Exclude those routes from the
sitemap. Keep the public tutorial and criteria map discoverable.

## Consequences

Learners can still use direct links and follow links from the tutorial. Search
engines that honor `noindex` can omit the demo pages from their results after
recrawling them.

## Alternatives considered

Excluding only booking pages would leave other clinic pages discoverable.
Indexing the full clinic with fictional labels could help people find the
exercises, but they could still encounter the pages outside the tutorial.
