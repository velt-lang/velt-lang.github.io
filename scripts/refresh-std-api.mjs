#!/usr/bin/env node
/**
 * Refreshes src/data/std-api.json, the standard library's API as
 * `velt doc --std --format json` writes it (velt-lang/velt#1951). The API
 * pages, their hover cards and backlinks, the search index's API records and
 * the catalog's export counts are all built from this one file.
 *
 *   node scripts/refresh-std-api.mjs [path/to/velt]
 *
 * Uses the `velt` given, else $VELT, else the one on PATH. The JSON output is
 * newer than velt 0.4.0: until a release has it, run a velt built from main
 * (`cargo build --release -p veltc` in velt-lang/velt). The file records the
 * velt version that wrote it.
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const velt = process.argv[2] ?? process.env.VELT ?? 'velt';
const out = join(import.meta.dirname, '..', 'src', 'data', 'std-api.json');

const run = (args) => execFileSync(velt, args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

const version = run(['--version']).trim();
const doc = JSON.parse(run(['doc', '--std', '--format', 'json', '-o', '-']));
if (doc.schemaVersion !== 1) {
    throw new Error(`velt doc wrote schemaVersion ${doc.schemaVersion}; src/lib/std-api.ts reads version 1`);
}

// `velt doc` lists every file of std, and marks the ones no program imports `internal`. The pages are
// the importable modules (a folder's index.velt); an internal file stays when one of those hands on
// what it declares, since that page shows the declaration.
// Globals with a page of their own (GUIDE_SLUG in src/lib/std-api.ts) are internal files too.
const globals = ['std/lang/symbol', 'std/lang/typed_array'];
const isModule = (m) => (/(^|\/)index\.velt$/.test(m.file) && !m.internal) || globals.includes(m.module);
const kept = new Set(doc.modules.filter(isModule).map((m) => m.module));
for (const m of doc.modules.filter(isModule)) {
    for (const e of m.exports) {
        if (e.reexportedFrom) kept.add(e.reexportedFrom.module);
    }
}
const all = doc.modules.length;
doc.modules = doc.modules.filter((m) => kept.has(m.module));

// One line per module keeps diffs readable without the indentation.
const lines = doc.modules.map((m) => JSON.stringify(m));
writeFileSync(
    out,
    `{"schemaVersion":${doc.schemaVersion},"title":${JSON.stringify(doc.title)},"generator":${JSON.stringify(version)},"modules":[\n${lines.join(',\n')}\n]}\n`,
);
console.log(`${out}: ${doc.modules.length} of ${all} files of std from ${version}`);
