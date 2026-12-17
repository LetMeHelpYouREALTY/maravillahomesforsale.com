# Maravilla self-improvement loop

Automated verification + agent playbook to keep production healthy without ad-hoc rediscovery.

## Quick start

```bash
npm run improvement-loop
```

Optional staging/preview:

```bash
SITE_URL=https://your-preview.vercel.app npm run improvement-loop
```

State is written to [`.loop/last-run.json`](../.loop/last-run.json) (regressions vs previous run when present).

## Agent skill

Load `.cursor/skills/maravilla-self-improvement-loop/SKILL.md` in Cursor Cloud or desktop.

## Weekly CI

GitHub Actions workflow `improvement-loop.yml` runs the same script on a schedule. Failures open a visible red check — fix one item, push `main`, re-run workflow.

## Change log

Human-readable pass history: [`improvement-loop-log.md`](./improvement-loop-log.md).