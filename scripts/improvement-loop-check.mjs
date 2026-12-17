#!/usr/bin/env node
/**
 * Maravilla self-improvement loop — machine verification gate.
 * Exit 0 when all critical checks pass; exit 1 otherwise.
 * Writes .loop/last-run.json for diffing across runs.
 */
import { writeFileSync, readFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const LOOP_DIR = join(ROOT, '.loop');
const STATE_PATH = join(LOOP_DIR, 'last-run.json');

const SITE = (process.env.SITE_URL || 'https://www.maravillahomesforsale.com').replace(
  /\/$/,
  ''
);

const CRITICAL_PAGES = [
  {
    path: '/',
    checks: [
      'office-listings-heading',
      'realscout-office-listings',
      '7025001953',
      'Maravilla Homes | Homes by Dr. Jan Duffy',
      '5135 W Washburn Rd Suite 201',
      'Daily 8:00 AM–8:00 PM',
    ],
  },
  { path: '/homes', checks: ['office-listings-heading', 'Homes for Sale in Maravilla'] },
  { path: '/about', checks: ['office-listings-heading', 'About Dr. Jan Duffy'] },
  { path: '/contact', checks: ['office-listings-heading', '5135 W Washburn'] },
  // GSC unparsable structured data URLs (Dec 2026 export)
  { path: '/resources', checks: ['office-listings-heading'] },
  { path: '/schools', checks: ['office-listings-heading'] },
  { path: '/buyers-guide', checks: ['office-listings-heading'] },
];

async function fetchText(path) {
  const url = `${SITE}${path}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'MaravillaImprovementLoop/1.0' },
    redirect: 'follow',
  });
  const text = await res.text();
  return { url, status: res.status, text };
}

function addCheck(report, id, ok, detail) {
  report.checks.push({ id, ok, detail });
  if (!ok) report.failed += 1;
}

/** @param {string} html */
function jsonLdBlocksAreValid(html) {
  const re =
    /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  let found = 0;
  while ((match = re.exec(html)) !== null) {
    found += 1;
    const raw = match[1].trim();
    if (raw.includes('[,') || raw.includes('[null')) {
      return false;
    }
    try {
      JSON.parse(raw);
    } catch {
      return false;
    }
  }
  return found > 0;
}

async function main() {
  const startedAt = new Date().toISOString();
  const report = {
    site: SITE,
    startedAt,
    checks: [],
    failed: 0,
    score: { passed: 0, total: 0 },
  };

  // robots.txt — AI crawler allowlist signal
  try {
    const robots = await fetchText('/robots.txt');
    addCheck(
      report,
      'robots-http-200',
      robots.status === 200,
      `status ${robots.status}`
    );
    addCheck(
      report,
      'robots-gptbot',
      /GPTBot/i.test(robots.text),
      'GPTBot rule present'
    );
  } catch (e) {
    addCheck(report, 'robots-fetch', false, String(e));
  }

  // llms.txt
  try {
    const llms = await fetchText('/llms.txt');
    addCheck(report, 'llms-http-200', llms.status === 200, `status ${llms.status}`);
    addCheck(
      report,
      'llms-brand',
      /Maravilla|Dr\. Jan Duffy/i.test(llms.text),
      'brand mention'
    );
  } catch (e) {
    addCheck(report, 'llms-fetch', false, String(e));
  }

  // Key pages
  for (const page of CRITICAL_PAGES) {
    try {
      const { status, text } = await fetchText(page.path);
      addCheck(
        report,
        `page-${page.path}-http`,
        status === 200,
        `status ${status}`
      );
      for (const needle of page.checks) {
        addCheck(
          report,
          `page-${page.path}-${needle}`,
          text.includes(needle),
          `contains "${needle}"`
        );
      }
      addCheck(
        report,
        `page-${page.path}-jsonld`,
        jsonLdBlocksAreValid(text),
        'ld+json scripts parse and are non-null'
      );
    } catch (e) {
      addCheck(report, `page-${page.path}-fetch`, false, String(e));
    }
  }

  // RealScout script host (layout)
  try {
    const home = await fetchText('/');
    addCheck(
      report,
      'realscout-script',
      /em\.realscout\.com/i.test(home.text),
      'em.realscout.com script reference'
    );
  } catch (e) {
    addCheck(report, 'realscout-script', false, String(e));
  }

  report.score.total = report.checks.length;
  report.score.passed = report.checks.filter((c) => c.ok).length;
  report.finishedAt = new Date().toISOString();
  report.ok = report.failed === 0;

  mkdirSync(LOOP_DIR, { recursive: true });

  let previous = null;
  if (existsSync(STATE_PATH)) {
    try {
      previous = JSON.parse(readFileSync(STATE_PATH, 'utf8'));
    } catch {
      previous = null;
    }
  }

  if (previous?.checks) {
    const prevById = Object.fromEntries(previous.checks.map((c) => [c.id, c.ok]));
    report.regressions = report.checks.filter((c) => prevById[c.id] === true && !c.ok);
    report.fixes = report.checks.filter((c) => prevById[c.id] === false && c.ok);
  }

  writeFileSync(STATE_PATH, `${JSON.stringify(report, null, 2)}\n`);

  console.log(JSON.stringify(report, null, 2));

  if (!report.ok) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});