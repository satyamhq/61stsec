// ============================================================
// 61st Sec — Production Build Guard (§3.2)
// Scans built .next prerendered HTML/RSC payloads & client JS chunks.
// Fails the build on any leaked [[...]] token, localhost, or prohibited IP/terms.
// ============================================================

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const APP_OUT = path.join(ROOT, '.next', 'server', 'app');
const STATIC_CHUNKS = path.join(ROOT, '.next', 'static', 'chunks');

function walk(dir, exts) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

const checks = [
  // Match upper-case placeholder tokens like [[PRICE]], [[AMAZON_URL]], [[NUTRITION]], etc. (avoids Next RSC [["$","...]] & [[...slug]])
  { name: 'Placeholder token ([[...]])', regex: /\[\[[A-Z][A-Z0-9_]*\]\]/g },
  { name: 'Localhost URL', regex: /https?:\/\/(?:localhost|127\.0\.0\.1)|localhost:\d+/gi },
  { name: 'Prohibited brand name', regex: /liquid\s*death/gi },
  { name: 'Legacy beer/alcohol terms', regex: /\b(0\.0%\s*alcohol|non-alcoholic\s*beer|tallboy\s*beer)\b/gi },
];

const targetFiles = [
  ...walk(APP_OUT, ['.html', '.rsc', '.meta', '.body']),
  ...walk(STATIC_CHUNKS, ['.js']),
];

const failures = [];

for (const file of targetFiles) {
  const rel = path.relative(ROOT, file);
  const content = fs.readFileSync(file, 'utf8');

  for (const check of checks) {
    const matches = content.match(check.regex);
    if (matches && matches.length > 0) {
      failures.push({
        file: rel,
        rule: check.name,
        samples: [...new Set(matches)].slice(0, 5),
      });
    }
  }
}

// Verify BEVERAGE_ONSITE_SALES flag-off component is truly absent from shipped HTML/JS when false
const siteConfig = fs.readFileSync(path.join(ROOT, 'lib', 'site-config.ts'), 'utf8');
if (/BEVERAGE_ONSITE_SALES:\s*false/.test(siteConfig)) {
  const pdpFiles = walk(path.join(APP_OUT, 'products'), ['.html', '.rsc']);
  for (const file of [...pdpFiles, ...walk(STATIC_CHUNKS, ['.js'])]) {
    const content = fs.readFileSync(file, 'utf8');
    if (content.includes('Subscribe & Save') || content.includes('YOU MAY ALSO LIKE')) {
      failures.push({
        file: path.relative(ROOT, file),
        rule: 'Flag-off BeverageOnsitePurchase leaked into shipped bundle/HTML',
        samples: ['Subscribe & Save / YOU MAY ALSO LIKE'],
      });
    }
  }
}

if (failures.length > 0) {
  console.error('\nBUILD GUARD FAILED — Forbidden content detected in production output:\n');
  for (const f of failures) {
    console.error(` - ${f.file}: ${f.rule} -> ${JSON.stringify(f.samples)}`);
  }
  process.exit(1);
}

console.log(`Build guard passed: scanned ${targetFiles.length} built files with 0 violations.`);
