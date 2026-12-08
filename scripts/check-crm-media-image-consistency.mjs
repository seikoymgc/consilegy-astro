/** Verify the built listing, article cover and OG use the exact same thumbnail. */
import { readFile, access } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { parse } from 'parse5';

const root = resolve(process.argv[2] ?? 'dist');
const origin = 'https://consilegy.com';
const attrs = node => Object.fromEntries((node.attrs ?? []).map(a => [a.name, a.value]));
const hasClass = (node, name) => (attrs(node).class ?? '').split(/\s+/).includes(name);
function all(node, test, out = []) {
  if (test(node)) out.push(node);
  for (const child of node.childNodes ?? []) all(child, test, out);
  return out;
}
const html = async path => parse(await readFile(join(root, path, 'index.html'), 'utf8'));
const imagePath = path => new URL(path, origin).pathname;
const articles = new Map();
const errors = [];
for (const prefix of ['', 'en/']) {
  for (const segment of ['b2b', 'b2c']) {
    const doc = await html(`${prefix}crm/media/${segment}`);
    const cards = all(doc, n => n.tagName === 'a' && hasClass(n, 'card'));
    if (!cards.length) errors.push(`No article cards: ${prefix}${segment}`);
    for (const card of cards) {
      const url = attrs(card).href;
      const image = all(card, n => n.tagName === 'img' && hasClass(n, 'thumb'))[0];
      const src = image && attrs(image).src;
      if (!url || !src) { errors.push(`Missing card image: ${url}`); continue; }
      if (articles.has(url) && articles.get(url) !== src) errors.push(`Conflicting listing images: ${url}`);
      articles.set(url, src);
    }
  }
}
for (const [url, expected] of articles) {
  try {
    const doc = await html(new URL(url, origin).pathname.replace(/^\//, ''));
    const covers = all(doc, n => n.tagName === 'img' && hasClass(n, 'eyecatch'));
    const og = all(doc, n => n.tagName === 'meta' && attrs(n).property === 'og:image');
    if (covers.length !== 1 || attrs(covers[0]).src !== expected) errors.push(`Article cover differs from listing: ${url}`);
    if (og.length !== 1 || new URL(attrs(og[0]).content, origin).href !== new URL(expected, origin).href) errors.push(`OG image differs from listing: ${url}`);
    if (!imagePath(expected).startsWith('/images/crm/media/thumb/')) errors.push(`Thumbnail missing; photo or SVG fallback: ${url}`);
    await access(resolve(root, '.' + imagePath(expected)));
  } catch (error) { errors.push(`${url}: ${error.message}`); }
}
console.log(JSON.stringify({ articles: articles.size, mismatches: errors.length, errors }, null, 2));
if (errors.length) process.exitCode = 1;
