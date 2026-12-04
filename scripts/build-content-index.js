#!/usr/bin/env node
/*
 * Builds data/content-index.json — the list of every essay and interview
 * in /content — so the website knows what to show.
 *
 * You never need to run this by hand: the "Update content index" GitHub
 * Action runs it whenever something in /content changes. To try it locally:
 *
 *     node scripts/build-content-index.js
 *
 * Rules (also explained in PUBLISHING.md):
 *   - Files in content/essays are essays; files in content/interviews are interviews.
 *   - Only .md, .markdown and .txt files are read.
 *   - Files whose names start with "_" or "." are ignored (use this for drafts and templates),
 *     as are README files. A piece with "draft: true" is also left out.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const SafarContent = require('./safar-content.js');

const ROOT = path.resolve(__dirname, '..');
const CONTENT = path.join(ROOT, 'content');
const OUT = path.join(ROOT, SafarContent.INDEX_URL);

/* The date a file was first added to the repository (YYYY-MM-DD), if git knows it. */
function firstCommitDate(rel) {
  try {
    const out = execFileSync('git', ['log', '--follow', '--diff-filter=A', '--format=%cs', '--', rel], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return out.split('\n').pop() || '';
  } catch (e) {
    return '';
  }
}

const items = [];
const notes = [];
const seen = new Map();

for (const folder of Object.keys(SafarContent.CATEGORIES)) {
  const dir = path.join(CONTENT, folder);
  if (!fs.existsSync(dir)) continue;
  const files = fs.readdirSync(dir, { withFileTypes: true }).filter(d => d.isFile()).map(d => d.name).sort();
  for (const name of files) {
    const ext = path.extname(name).toLowerCase();
    if (name.startsWith('_') || name.startsWith('.') || /^readme(\.|$)/i.test(name)) continue;
    if (!SafarContent.EXTENSIONS.includes(ext)) {
      if (!/\.(jpe?g|png|gif|webp|svg|avif|pdf)$/i.test(name)) notes.push(`${folder}/${name}: skipped — only .md and .txt files are published`);
      continue;
    }
    const rel = `content/${folder}/${name}`;
    const text = fs.readFileSync(path.join(dir, name), 'utf8');
    const parsed = SafarContent.parseFile(rel, text, { date: firstCommitDate(rel) });
    const meta = parsed.meta;
    parsed.warnings.forEach(w => notes.push(`${rel}: ${w}`));

    if (meta.draft) { notes.push(`${rel}: draft — not published`); continue; }
    if (!meta.words) notes.push(`${rel}: the file has no text after the title`);

    // two files must not share a web address
    let id = meta.id;
    if (seen.has(id)) {
      let n = 2;
      while (seen.has(`${id}-${n}`)) n++;
      notes.push(`${rel}: another file already uses the address "${id}", so this one became "${id}-${n}"`);
      id = `${id}-${n}`;
    }
    seen.set(id, rel);
    delete meta.draft;
    items.push({ ...meta, id });
  }
}

// newest first; same day → alphabetical
items.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

const json = JSON.stringify({
  note: 'Generated automatically from the files in /content by scripts/build-content-index.js. Do not edit by hand — your changes would be overwritten.',
  count: items.length,
  items
}, null, 2) + '\n';

fs.mkdirSync(path.dirname(OUT), { recursive: true });
const before = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
if (before !== json) fs.writeFileSync(OUT, json);

console.log(`Published pieces: ${items.length} (${items.filter(x => x.category === 'essay').length} essays, ${items.filter(x => x.category === 'interview').length} interviews)`);
items.forEach(x => console.log(`  ${x.date}  ${x.category.padEnd(9)}  ${x.title}  →  #/post/${x.id}`));
if (notes.length) {
  console.log('\nNotes:');
  notes.forEach(n => console.log('  - ' + n));
}
console.log(before === json ? '\nNo change to ' + SafarContent.INDEX_URL : '\nUpdated ' + SafarContent.INDEX_URL);

// a short report on the Action's summary page
if (process.env.GITHUB_STEP_SUMMARY) {
  const rows = items.map(x => `| ${x.date} | ${x.category} | ${x.title.replace(/\|/g, '\\|')} | \`${x.file}\` |`).join('\n');
  const md = `### Interviews & Essays: ${items.length} published\n\n| Date | Category | Title | File |\n|---|---|---|---|\n${rows}\n` +
    (notes.length ? `\n**Notes**\n\n${notes.map(n => '- ' + n).join('\n')}\n` : '');
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
}
