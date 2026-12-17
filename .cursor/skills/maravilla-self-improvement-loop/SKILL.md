---
name: maravilla-self-improvement-loop
description: >-
  Closed-loop site health for maravillahomesforsale.com — verify production,
  diff against .loop/last-run.json, ship one highest-leverage fix, re-run until green.
  Use for weekly maintenance, post-deploy QA, GSC drift, NAP/schema/RealScout checks.
---

# Maravilla self-improvement loop

**Done** = `npm run improvement-loop` exits 0 against `https://www.maravillahomesforsale.com` and regressions from last run are empty.

## Guardrails

- Research with Parallel Search / current docs before SEO or platform claims.
- **One fix per pass** (highest leverage first).
- Verify with machine checks — never self-report only.
- Ask before FUB publish, email, GBP live writes, or destructive git ops.
- NAP phone on this site: **(702) 500-1953** only (`src/lib/config/business-info.ts`).

## Each pass (order)

1. **Verify** — `npm run improvement-loop` (or `SITE_URL=... node scripts/improvement-loop-check.mjs`).
2. **Diff** — read `.loop/last-run.json` → `regressions` / `fixes`.
3. **Research** — if failing checks touch SEO/schema/GSC, search current guidelines.
4. **Fix** — smallest correct diff; run `npm run build`.
5. **Ship** — commit + push `main` (Vercel production).
6. **Re-verify** — wait for deploy, run improvement-loop again.
7. **Log** — append one line to `docs/improvement-loop-log.md` (date, fix, verify result).

Max **10 iterations** per session; then stop and report blockers.

## Scoring rubric (extend over time)

| ID | What |
|----|------|
| robots-gptbot | AI crawler rules in `robots.ts` |
| llms-* | `/llms.txt` live and on-brand |
| page-*/office-listings-heading | RealScout block under hero |
| page-*/jsonld-null | No `[null,` JSON-LD |
| realscout-script | Script from `em.realscout.com` |
| NAP | GBP-aligned phone/address on key pages |

## Kickoff (copy to agent)

```
Goal: Maravilla improvement loop — all improvement-loop checks green on production.
Run npm run improvement-loop. If fail: pick ONE failing check, fix, build, push main, re-verify.
Stop before live FUB/GBP writes. Log to docs/improvement-loop-log.md.
```

## Recurrence

- **GitHub:** `.github/workflows/improvement-loop.yml` (weekly + manual).
- **Cursor:** `/loop 1d` with the kickoff prompt, or `subscribe_timer` Mondays 9am America/Los_Angeles.

## Related skills

- `aeo-bestpractices-improvement-loop` — portfolio-wide AEO (add Maravilla when queued).
- `weekly-signal-diff` — cross-repo signal diff in user store.
- `testing-runbook-creator` — record new verify recipes in `docs/testing-runbook.md`.