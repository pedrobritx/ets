#!/usr/bin/env node
/**
 * Check — and with --fix, repair — the internal markdown links inherited from the
 * Notion export.
 *
 * Notion writes internal links as "<Parent%20Title>/<Child%20Title>%20<32-hex-page-id>.md".
 * After the restructuring pass those paths no longer exist. The 32-hex page id survives
 * in tools/rename-map.json, so every such link can be rewritten to a correct relative
 * path without guessing from titles.
 *
 *     node tools/check-links.mjs         # report only, non-zero exit if anything is broken
 *     node tools/check-links.mjs --fix   # rewrite Notion links, then report
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, dirname, posix } from 'node:path';

const FIX = process.argv.includes('--fix');
const RENAME_MAP = JSON.parse(readFileSync('tools/rename-map.json', 'utf8'));

/** page id → new repo-relative path */
const byPageId = new Map(Object.entries(RENAME_MAP).map(([id, e]) => [id, e.to]));

/** Any link target that ends in a 32-hex page id plus .md — tolerates ( ) inside the path. */
const NOTION_LINK = /\]\(([^\n]*?([0-9a-f]{32})\.md)\)/g;
/** Notion exports its own table-of-contents anchors as "about:blank#heading-slug". */
const ORPHAN_ANCHOR = /\]\(about:blank(#[^)\s]*)\)/g;
/** Every other relative markdown link. */
const RELATIVE_LINK = /\]\((?!https?:|mailto:|#)([^)\s#]+)(#[^)\s]*)?\)/g;

const SKIP_DIRS = new Set(['.git', 'node_modules', 'data', 'schemas']);

function markdownFiles(dir = '.') {
  const out = [];
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue;
    const full = join(dir, entry).replace(/^\.\//, '');
    if (statSync(full).isDirectory()) out.push(...markdownFiles(full));
    else if (entry.endsWith('.md')) out.push(full);
  }
  return out;
}

/** Repo-relative target → the "../foo/bar.md" form a reader of `source` needs. */
function relativeFrom(source, target) {
  const rel = relative(dirname(source), target).split(/[\\/]/).join(posix.sep);
  return rel.startsWith('.') ? rel : `./${rel}`;
}

let rewritten = 0;
let anchorsFixed = 0;
const unresolved = [];
const broken = [];

for (const file of markdownFiles()) {
  const original = readFileSync(file, 'utf8');
  let text = original;

  text = text.replace(NOTION_LINK, (match, _path, pageId) => {
    const target = byPageId.get(pageId);
    if (!target) {
      unresolved.push({ file, pageId });
      return match;
    }
    rewritten++;
    return `](${relativeFrom(file, target)})`;
  });

  text = text.replace(ORPHAN_ANCHOR, (_match, anchor) => {
    anchorsFixed++;
    return `](${anchor})`;
  });

  if (FIX && text !== original) writeFileSync(file, text);

  // Verify what remains actually resolves on disk.
  for (const [, target] of (FIX ? text : original).matchAll(RELATIVE_LINK)) {
    const decoded = decodeURIComponent(target);
    if (/[0-9a-f]{32}\.md$/.test(decoded)) continue; // already counted as unresolved
    const resolved = join(dirname(file), decoded);
    if (!existsSync(resolved)) broken.push({ file, target: decoded });
  }
}

const pending = rewritten + anchorsFixed;
if (FIX) {
  console.log(`${pending ? '✓' : '·'} rewrote ${rewritten} Notion link(s) and ${anchorsFixed} orphan anchor(s)`);
} else if (pending) {
  console.log(`· ${pending} Notion link(s)/anchor(s) would be rewritten (run with --fix)`);
}

for (const { file, pageId } of unresolved) {
  console.error(`✗ ${file}: link to page ${pageId}, which is not in the export`);
}
for (const { file, target } of broken) {
  console.error(`✗ ${file}: broken relative link → ${target}`);
}

const failures = unresolved.length + broken.length + (FIX ? 0 : pending);
if (failures === 0) console.log('✓ all internal links resolve');
process.exit(failures === 0 ? 0 : 1);
