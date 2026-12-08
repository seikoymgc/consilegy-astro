#!/usr/bin/env python3
"""Generate one editorial PNG through Recraft. Never publishes or overwrites assets."""
import argparse, base64, hashlib, json, os, struct, sys, urllib.request, urllib.error
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ENDPOINT = 'https://external.api.recraft.ai/v1/images/generations'
REFERENCE_REL = Path('media/content-ops/reviews/assets/2026-11-12/founder-sales-editorial-posture-v4.png')
REFERENCE = ROOT / REFERENCE_REL
# Independent worktrees do not always contain this local approved style asset.
if not REFERENCE.exists():
    REFERENCE = Path.home() / 'Claude/consilegy-astro' / REFERENCE_REL
TOKEN_FILE = Path.home() / '.config/consilegy/recraft-token'

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--prompt-file', type=Path, required=True)
    ap.add_argument('--output', type=Path, required=True)
    ap.add_argument('--reference', type=Path, default=REFERENCE)
    ap.add_argument('--dry-run', action='store_true', help='Validate inputs without an API call or charge')
    args = ap.parse_args()
    if args.output.suffix.lower() != '.png':
        raise ValueError('Output must have a .png extension')
    record = ROOT / 'media/content-ops/reviews/recraft-api' / (args.output.stem + '.json')
    if args.output.exists() or record.exists():
        raise ValueError('Output or generation record exists; choose a new versioned filename')
    prompt = args.prompt_file.read_text().strip()
    if not prompt or len(prompt) > 9000:
        raise ValueError('Prompt must contain 1–9000 characters')
    reference = args.reference.read_bytes()
    if not reference.startswith(b'\x89PNG\r\n\x1a\n') or len(reference) >= 20 * 1024 * 1024:
        raise ValueError('Style reference must be a PNG smaller than 20 MB')
    prompt += ('\nMatch only the reference lighting, tonal depth, natural colors and material texture; '
               'do not copy its person, face or composition. Contemporary editorial business photograph, '
               'Japanese workplace, natural directional daylight, realistic anatomy, no text, no logo, '
               'no sepia, no film grain. Leave safe margins for a wide editorial crop.')
    payload = dict(prompt=prompt, model='recraftv4_styles', size='2:1', n=1,
                   image_format='png', response_format='b64_json', style_match='flexible',
                   style_reference_urls=['data:image/png;base64,' + base64.b64encode(reference).decode()])
    if args.dry_run:
        print(json.dumps({'dry_run': True, 'model': payload['model'], 'size': payload['size'],
                          'output': str(args.output), 'reference_sha256': hashlib.sha256(reference).hexdigest()}))
        return
    token = os.environ.get('RECRAFT_API_TOKEN') or os.environ.get('RECRAFT_API_KEY')
    if not token and TOKEN_FILE.exists():
        if TOKEN_FILE.stat().st_mode & 0o077:
            raise ValueError('Private token file requires chmod 600')
        token = TOKEN_FILE.read_text().strip()
    if not token:
        raise ValueError('Set RECRAFT_API_TOKEN or private ~/.config/consilegy/recraft-token (chmod 600); no API call made')
    req = urllib.request.Request(ENDPOINT, data=json.dumps(payload).encode(), method='POST',
                                 headers={'Authorization': 'Bearer ' + token.strip(), 'Content-Type': 'application/json'})
    # No automatic POST retries: a timeout may already have incurred a generation charge.
    try:
        with urllib.request.urlopen(req, timeout=180) as response:
            result = json.load(response)
    except urllib.error.HTTPError as exc:
        raise ValueError(f'Recraft API HTTP {exc.code}; generation not verified; no automatic retry') from None
    except (urllib.error.URLError, TimeoutError):
        raise ValueError('Recraft connection failed; generation/charge status unknown; no automatic retry') from None
    data = base64.b64decode(result['data'][0]['b64_json'], validate=True)
    if not data.startswith(b'\x89PNG\r\n\x1a\n') or len(data) < 24:
        raise ValueError('API response is not a PNG')
    width, height = struct.unpack('>II', data[16:24])
    if width != 2 * height:
        raise ValueError('API PNG is not 2:1; not installed')
    args.output.parent.mkdir(parents=True, exist_ok=True)
    record.parent.mkdir(parents=True, exist_ok=True)
    with args.output.open('xb') as output:
        output.write(data)
    receipt = dict(created_at=datetime.now(timezone.utc).isoformat(), provider='Recraft API',
                   model=payload['model'], prompt=prompt, reference_sha256=hashlib.sha256(reference).hexdigest(),
                   style_id=result.get('style_id'), credits=result.get('credits'),
                   output=str(args.output), width=width, height=height,
                   image_sha256=hashlib.sha256(data).hexdigest(), visual_review='pending', published=False)
    with record.open('x') as output:
        json.dump(receipt, output, ensure_ascii=False, indent=2)
    print(f'Saved {args.output} ({width}x{height}); visual review and image mapping still required. Record: {record}')

if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError, KeyError, IndexError) as exc:
        print(f'Recraft generation stopped: {exc}', file=sys.stderr)
        sys.exit(1)
