# Review Instructions

Catastrophic failure in this repo means inventing career history, metrics, or projects not backed by `/docs/`, leaking personal phone/address data, shipping unapproved client JS frameworks or external tracking/font CDNs, or breaking WCAG 2.1 AA accessibility and anti-FOUC guarantees. That is always Important.

- Every claim about behavior needs an exact `file:line` as evidence.
- If a bug is part of a pattern, say so, so every case gets fixed.
- When `src/data/` or `src/content/projects/` changes, cross-check verbatim accuracy against `/docs/` and confirm "IT" terminology (never "TIC").
- When `src/layouts/` or `src/components/` changes, check keyboard `:focus-visible`, heading hierarchy, dark/light contrast, and zero-CLS image dimensions.
- Skip lockfiles, generated code, and anything `scripts/check.sh` / CI already checks.
- Style and naming are a `Nit`. Report five of those at most, in a single review round.
