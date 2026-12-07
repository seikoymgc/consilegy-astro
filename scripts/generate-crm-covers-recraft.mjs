#!/usr/bin/env node
// Recraft API only. Generated files stay outside public/ until visual review.
import { readFile, writeFile, mkdir, access, stat, realpath, unlink } from 'node:fs/promises';
import { homedir } from 'node:os';
import { resolve, join, dirname, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

const API = 'https://external.api.recraft.ai/v1';
const tokenPath = join(homedir(), '.config/recraft/api-token');
const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PRICE_UNITS = 35; // Official pricing verified 2026-12-07: $0.035/image.
const args = process.argv.slice(2);
const option = (name, fallback) => {
  const i = args.indexOf(name);
  if (i < 0) return fallback;
  if (!args[i + 1] || args[i + 1].startsWith('--')) throw new Error(`${name} needs a value`);
  return args[i + 1];
};
const exists = async path => { try { await access(path); return true; } catch { return false; } };
const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
async function token() {
  if (!process.env.RECRAFT_API_TOKEN && await exists(tokenPath) && ((await stat(tokenPath)).mode & 0o077)) throw new Error('Token file must have permissions 600.');
  const value = (process.env.RECRAFT_API_TOKEN || await readFile(tokenPath, 'utf8').catch(() => '')).trim();
  if (!value || /\s/.test(value)) throw new Error(`Set RECRAFT_API_TOKEN or save the token alone in ${tokenPath}. Never commit it.`);
  return value;
}
async function request(path, key, body) {
  const response = await fetch(`${API}${path}`, {
    method: body ? 'POST' : 'GET', redirect: 'error',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    ...(body ? { body: JSON.stringify(body) } : {}), signal: AbortSignal.timeout(180_000),
  });
  // Do not dump server responses: they may echo credentials or temporary URLs.
  if (!response.ok) throw new Error(`Recraft HTTP ${response.status}. No automatic retry.`);
  return body ? response.text() : response.json();
}
async function finish(base, item, fingerprint) {
  const pending = JSON.parse(await readFile(`${base}.pending.json`, 'utf8'));
  if (pending.requestHash !== fingerprint) throw new Error('Saved request differs from plan.');
  const result = JSON.parse(await readFile(`${base}.response.json`, 'utf8'));
  const image = result.data?.[0];
  if (typeof image?.b64_json !== 'string' || !image.b64_json.length) throw new Error('Saved response has no image. Inspect it before any new paid request.');
  const bytes = Buffer.from(image.b64_json, 'base64');
  const info = await sharp(bytes).metadata();
  if (info.format !== 'png' || info.width !== 1536 || info.height !== 768) throw new Error('Unexpected image format or dimensions. Saved response retained.');
  const webp = await sharp(bytes).resize(1200, 630, { fit: 'cover' }).webp({ quality: 88 }).toBuffer();
  for (const [suffix, content] of [['.png', bytes], ['.webp', webp]]) {
    if (await exists(base + suffix)) {
      if (!(await readFile(base + suffix)).equals(content)) throw new Error('Partial image differs from saved response. Restore from the response before marking complete.');
    } else await writeFile(base + suffix, content, { flag: 'wx' });
  }
  await writeFile(`${base}.json`, JSON.stringify({ slug: item.slug, generator: 'Recraft API', model: pending.payload.model, prompt: item.prompt, scene: item.scene, requestHash: fingerprint, imageId: image.image_id ?? null, apiUnits: result.credits ?? null, generated: pending.started, visualReview: 'pending', terms: { checked: '2026-12-07', url: 'https://www.recraft.ai/legal/developer-terms' } }, null, 2), { flag: 'wx' });
  await writeFile(`${base}.pending.json`, JSON.stringify({ ...pending, status: 'completed' }, null, 2));
  return result.credits;
}
async function main() {
  if (args.includes('--check')) {
    const account = await request('/users/me', await token());
    if (!Number.isFinite(account.credits)) throw new Error('API balance is missing.');
    console.log(JSON.stringify({ connected: true, apiUnits: account.credits }));
    return;
  }
  const planPath = option('--plan');
  if (!planPath) throw new Error('Use --check, or --plan <json> [--dry-run | --generate] [--limit 1] [--out <directory>].');
  if (['--generate', '--dry-run', '--resume'].filter(x => args.includes(x)).length !== 1) throw new Error('Choose exactly one of --generate, --dry-run or --resume.');
  const plan = JSON.parse(await readFile(planPath, 'utf8'));
  if (!Array.isArray(plan) || !plan.length) throw new Error('Plan must be a nonempty array.');
  const slugs = new Set(), signatures = new Set();
  for (const item of plan) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug) || slugs.has(item.slug)) throw new Error('Invalid or duplicate slug.');
    if (typeof item.prompt !== 'string' || item.prompt.length < 80) throw new Error(`Missing prompt: ${item.slug}`);
    const scene = item.scene;
    if (!scene || ['place', 'people', 'view', 'action'].some(k => typeof scene[k] !== 'string' || !scene[k].trim())) throw new Error(`Missing scene design: ${item.slug}`);
    const signature = hash(scene);
    if (signatures.has(signature)) throw new Error(`Repeated scene design: ${item.slug}`);
    slugs.add(item.slug); signatures.add(signature);
  }
  const limit = Number(option('--limit', '1'));
  if (!Number.isInteger(limit) || limit < 1 || limit > 50) throw new Error('--limit must be 1–50.');
  const output = resolve(option('--out', join(repoRoot, 'output/recraft-api')));
  await mkdir(output, { recursive: true });
  const actual = (await realpath(output)).toLowerCase();
  const root = (await realpath(repoRoot)).toLowerCase();
  const rel = relative(root, actual);
  const outside = rel.startsWith(`..${process.platform === 'win32' ? '\\' : '/'}`) || isAbsolute(rel);
  const review = join(root, 'output/recraft-api');
  if (actual.split(/[\\/]/).includes('public') || (!outside && actual !== review && !actual.startsWith(review + '/'))) throw new Error('Output must be outside the repository or within output/recraft-api; never public/.');
  const selected = plan.slice(0, limit);
  console.log(JSON.stringify({ model: 'recraftv4_1', images: selected.length, estimatedUSD: Number((selected.length * .035).toFixed(3)), output }));
  if (args.includes('--dry-run')) return;
  const maxUnits = Number(option('--max-units', '0'));
  if (!args.includes('--resume') && (!Number.isInteger(maxUnits) || maxUnits < selected.length * PRICE_UNITS)) throw new Error('Set --max-units to the approved API unit budget.');
  let spent = 0;
  for (const item of selected) {
    const base = join(output, item.slug);
    const payload = { model: 'recraftv4_1', prompt: item.prompt, size: '1536x768', n: 1, response_format: 'b64_json', image_format: 'png' };
    const fingerprint = hash(payload);
    if (await exists(`${base}.json`)) {
      const saved = JSON.parse(await readFile(`${base}.json`, 'utf8'));
      if (saved.requestHash !== fingerprint || !await exists(`${base}.webp`) || !await exists(`${base}.png`)) throw new Error(`Existing output differs or is incomplete: ${item.slug}`);
      console.log(`Already generated: ${item.slug}`); continue;
    }
    if (args.includes('--resume')) {
      const units = await finish(base, item, fingerprint);
      if (units !== PRICE_UNITS) throw new Error('Saved charge differs from verified pricing; image retained.');
      console.log(`Resumed saved response without an API request: ${item.slug}`); continue;
    }
    for (const suffix of ['.png', '.webp', '.pending.json', '.response.json']) if (await exists(base + suffix)) throw new Error(`Existing partial output: ${item.slug}. Use --resume only if a saved response exists; otherwise check Recraft billing before retrying.`);
    const key = await token();
    const account = await request('/users/me', key);
    if (!Number.isFinite(account.credits) || account.credits < PRICE_UNITS || spent + PRICE_UNITS > maxUnits) throw new Error('Insufficient API units or approved budget.');
    const registry = join(homedir(), '.cache/recraft-crm/requests');
    await mkdir(registry, { recursive: true });
    const reservation = join(registry, `${fingerprint}.json`);
    // Exclusive file prevents concurrent calls and accidental double billing.
    const pending = { requestHash: fingerprint, payload, started: new Date().toISOString(), status: 'sent', creditsBefore: account.credits };
    try { await writeFile(reservation, JSON.stringify({ output: base, started: pending.started }), { flag: 'wx' }); }
    catch (error) {
      if (error.code === 'EEXIST') throw new Error('This exact request was already reserved in another run. No request sent. Check ~/.cache/recraft-crm/requests.');
      throw new Error('Cannot reserve API request. No request sent. Check request cache permissions.');
    }
    try { await writeFile(`${base}.pending.json`, JSON.stringify(pending, null, 2), { flag: 'wx' }); }
    catch (error) { await unlink(reservation); throw error; }
    try {
      const raw = await request('/images/generations', key, payload);
      await writeFile(`${base}.response.json`, raw, { flag: 'wx', mode: 0o600 });
    } catch {
      await writeFile(`${base}.pending.json`, JSON.stringify({ ...pending, status: 'unknown_billing' }, null, 2));
      throw new Error('Generation billing status is unknown. Check Recraft request history and balance; do not remove pending or retry automatically.');
    }
    const units = await finish(base, item, fingerprint);
    spent += Number.isFinite(units) ? units : PRICE_UNITS;
    if (units !== PRICE_UNITS) throw new Error('Reported API charge differs from verified pricing. Saved image retained; stopped before another request.');
    console.log(`Generated for review: ${item.slug}`);
  }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
