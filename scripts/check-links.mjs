// Checks every internal link, image and #anchor in the built site (dist/). Run after "npm run build".
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');
const files = readdirSync('dist', { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
const html = new Map(files.map((f) => [f.replaceAll('\\', '/'), readFileSync(join('dist', f), 'utf8')]));
const problems = [];

for (const [file, text] of html) {
  for (const [, raw] of text.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(raw)) continue;
    const [path, hash] = raw.split('#');
    if (path && !path.startsWith(base)) { problems.push(`${file}: ${raw} is outside the base path ${base}`); continue; }
    const target = path ? path.slice(base.length) : file;
    const page = target === '' || target.endsWith('/') ? `${target}index.html` : target;
    if (!existsSync(join('dist', decodeURIComponent(page)))) problems.push(`${file}: ${raw} does not exist`);
    else if (hash && !(html.get(page) ?? readFileSync(join('dist', page), 'utf8')).includes(`id="${hash}"`)) problems.push(`${file}: ${raw} has no matching section`);
  }
}
if (problems.length) { console.error(problems.join('\n')); console.error(`\n${problems.length} broken links`); process.exit(1); }
console.log(`Links OK in ${html.size} pages`);
