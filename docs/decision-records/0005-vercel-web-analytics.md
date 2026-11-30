# ADR-005: Use Vercel Web Analytics on Hobby

## Status

Accepted. Setup pending.

## Date

2026-11-30

## Context

A11y Road needs basic visibility into tutorial usage while keeping hosting
costs low. Vercel Web Analytics provides visitor counts, page views, and
referrers. Hobby includes 50,000 events per month shared across team projects.
Vercel pauses collection after the limit instead of charging for overages.
[Web Analytics pricing and limits](https://vercel.com/docs/analytics/limits-and-pricing)

## Decision

Use Vercel Web Analytics on Hobby for page views only. Skip custom tracking
for search queries and booking interactions. Use existing Vercel runtime logs
for server-side troubleshooting and defer paid monitoring.

## Consequences

Page-view reports will show how visitors use the tutorial. Browser errors,
uptime, and crawler request volume require separate signals. Revisit dedicated
error monitoring if production failures become hard to diagnose.

## Alternatives considered

Speed Insights could add real-user performance data. Dedicated error reporting
could surface browser failures. Both can be revisited when there is a specific
monitoring need.
