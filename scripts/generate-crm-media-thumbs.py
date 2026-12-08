"""Revenue CRM 使い方メディアの一覧サムネイル（1200x630）を作る。

形（2026-12-08 代表と決めた形）:
- 左：Revenue CRM のアイコンと名前、白い帯に黒の見出し2行、エディション色の帯に仕事の種類
- 右1/3：記事の場面写真（hero2）。斜めの線で区切る。写真は暗い所を持ち上げて明るくする
- 法人向け：地 #E2E8F0、線と帯はロゴの紺 #1E3A8A、アイコンはティール→紺
- スクール：地はスクール版の画面と同じ #F4F1E9、線と帯はスクール版のオレンジ #FF5C3E、アイコンはオレンジ

見出しの文は scripts/data/crm-media-thumb-copy.json。写真が無い記事は作らない（一覧は今までどおり写真か文字の画像に落ちる）。
写真の切り出し位置は、人や物が写っている所（背景を除いた所）の重心に合わせる。rembg が無ければ写真の中央。

使い方: python3 scripts/generate-crm-media-thumbs.py [--suffix -2026b] [slug ...]
"""
import json, os, re, sys
from PIL import Image, ImageDraw, ImageFont, ImageStat

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HERO = os.path.join(ROOT, 'public/images/crm/media/hero2')
OUT = os.path.join(ROOT, 'public/images/crm/media/thumb')
SUFFIX = '-2026a'  # 既定。作り直すときは --suffix -2026b のように1つ上げる（同名で上書きしない。Cloudflareが旧画像を返すため）。src/lib/crm-media.ts の THUMB_SUFFIXES にあるものだけ使える

FONT_DIR = os.environ.get('CJK_FONT_DIR', '/usr/share/fonts/opentype/noto')
F_BLACK = os.path.join(FONT_DIR, 'NotoSansCJK-Black.ttc')
F_BOLD = os.path.join(FONT_DIR, 'NotoSansCJK-Bold.ttc')
def font(path, size): return ImageFont.truetype(path, size, index=0)  # index 0 = JP

W, H, SS = 1200, 630, 3
TOP_X, BOT_X, STRIPE = 470, 380, 14       # 写真の左の辺：上は x=W-TOP_X、下は x=W-BOT_X
LX, LOGO_Y, LOGO_H = 64, 52, 40
BLACK, WHITE = (15, 23, 42), (255, 255, 255)
STYLE = {
    'b2b': dict(bg=(226, 232, 240), accent=(30, 58, 138), icon='revenue-crm-logo-v3-512.png'),
    'b2c': dict(bg=(244, 241, 233), accent=(255, 92, 62), icon='revenue-crm-school-logo-orange-512.png'),
}
CATEGORY = {
    'input': {'ja': '入力する仕事', 'en': 'Entering data'},
    'setup': {'ja': '設定する仕事', 'en': 'Setting up'},
    'operate': {'ja': '運用を回す仕事', 'en': 'Running it'},
}
SCHOOL = {'ja': 'オンラインスクール', 'en': 'Online schools'}

def hero_filenames():
    src = open(os.path.join(ROOT, 'src/lib/crm-media.ts'), encoding='utf-8').read()
    block = src[src.index('const HERO_FILENAMES'):]
    block = block[:block.index('};')]
    return dict(re.findall(r"'([a-z0-9-]+)':\s*'([a-z0-9-]+)'", block))

def front(path):
    text = open(path, encoding='utf-8').read()
    get = lambda k: (re.search(rf'^{k}:\s*"?(.*?)"?\s*$', text, re.M) or [None, ''])[1]
    return {'segment': get('segment'), 'category': get('category')}

def vc(d, x, top, h, text, f, fill, right=False):
    """見える文字の上下を測って、top〜top+h の真ん中に置く"""
    b = d.textbbox((0, 0), text, font=f)
    y = top + (h - (b[3] - b[1])) / 2 - b[1]
    if right: x = x - (b[2] - b[0]) - b[0]
    else: x = x - b[0]
    d.text((x, y), text, font=f, fill=fill)

def bar(d, x, y, text, f, padx, h, bg, fg):
    b = d.textbbox((0, 0), text, font=f)
    d.rectangle((x, y, x + (b[2] - b[0]) + padx * 2, y + h), fill=bg)
    vc(d, x + padx, y, h, text, f, fg)

_session = None
def subject_x(img):
    """背景を除いた所の重心（上半分を重く見る＝顔や手のある所）。rembg が無ければ中央"""
    global _session
    try:
        from rembg import remove, new_session
        import numpy as np
        if _session is None: _session = new_session('isnet-general-use')
        a = np.asarray(remove(img, session=_session, only_mask=True)).astype(float) / 255
        rows = np.linspace(1.6, 0.6, a.shape[0])[:, None]
        w = a * rows
        if w.sum() < 1: return img.width / 2
        return float((w.sum(axis=0) * np.arange(a.shape[1])).sum() / w.sum())
    except Exception:
        return img.width / 2

def faces(img):
    """顔の位置（OpenCV の Haar。無ければ空）"""
    try:
        import cv2, numpy as np
        g = cv2.cvtColor(np.asarray(img), cv2.COLOR_RGB2GRAY)
        found = []
        for name in ('haarcascade_frontalface_default.xml', 'haarcascade_profileface.xml'):
            c = cv2.CascadeClassifier(cv2.data.haarcascades + name)
            for flip in (False, True) if 'profile' in name else (False,):
                gg = cv2.flip(g, 1) if flip else g
                for (x, y, w, h) in c.detectMultiScale(gg, 1.1, 6, minSize=(50, 50)):
                    if flip: x = g.shape[1] - x - w
                    found.append((int(x), int(y), int(w), int(h)))
        # 重なりを1つにまとめる
        out = []
        for f in sorted(found, key=lambda f: -f[2] * f[3]):
            if all(abs(f[0] + f[2] / 2 - o[0] - o[2] / 2) > o[2] / 2 or abs(f[1] + f[3] / 2 - o[1] - o[3] / 2) > o[3] / 2 for o in out):
                out.append(f)
        return out
    except Exception:
        return []

def choose_x0(src, cw):
    """斜めの線で顔が切れない位置を選ぶ。顔が見つからなければ、写っている物の重心を見える部分の中央に置く"""
    vis_center = (W - (TOP_X + BOT_X) / 2 + W) / 2 - (W - cw)
    cx = subject_x(src)
    default = int(min(max(cx - vis_center, 0), W - cw))
    fs = faces(src)
    if not fs: return default
    best, best_score = default, None
    for x0 in range(0, W - cw + 1, 4):
        score = 0.0
        for (fx, fy, fw, fh) in fs:
            # 顔の左右の端が、その高さで見えている範囲（線の右〜写真の右端）に入っているか
            left_edge = x0 + (cw - TOP_X) + (TOP_X - BOT_X) * (fy + fh / 2) / H + 12
            right_edge = x0 + cw - 12
            a, b = fx - fw * 0.15, fx + fw * 1.15  # 顔の少し外側まで含める
            area = fw * fh
            if a >= left_edge and b <= right_edge: score += area
            elif b <= left_edge - 0 or a >= right_edge: score += 0
            else: score -= 2 * area
        score -= abs(x0 - default) * 0.5  # 同じなら写っている物の重心に近いほうを選ぶ
        if best_score is None or score > best_score:
            best, best_score = x0, score
    return best

def brighten(ph):
    """暗い写真だけ持ち上げる（平均の明るさ150を目安。白は飛ばさない）"""
    mean = ImageStat.Stat(ph.convert('L')).mean[0]
    if mean >= 150: return ph
    g = 0.8 if mean < 130 else 0.9
    return ph.point(lambda v: round(255 * (v / 255) ** g))

def make(slug, meta, copy, photo_path, icons):
    seg = 'b2c' if meta['segment'] == 'b2c' else 'b2b'
    st = STYLE[seg]
    cw = TOP_X + STRIPE
    if photo_path is None:
        # 写真がまだ無い記事：右1/3は地の色に薄いエディション色を混ぜた無地（写真ができたら作り直す）
        tint = tuple(round(c * 0.18 + 255 * 0.82) for c in st['accent'])
        src = Image.new('RGB', (W, H), tint)
    else:
        src = Image.open(photo_path).convert('RGB')
    if src.size != (W, H):
        r = max(W / src.width, H / src.height)
        src = src.resize((round(src.width * r), round(src.height * r)), Image.LANCZOS)
        l, t = (src.width - W) // 2, (src.height - H) // 2
        src = src.crop((l, t, l + W, t + H))
    x0 = OVERRIDES[slug] if slug in OVERRIDES else (0 if photo_path is None else choose_x0(src, cw))
    ph = brighten(src.crop((x0, 0, x0 + cw, H)))
    outs = {}
    for lang in ('ja', 'en'):
        im = Image.new('RGB', (W, H), st['bg'])
        big = (W * SS, H * SS)
        mask = Image.new('L', big, 0)
        ImageDraw.Draw(mask).polygon([((W - TOP_X) * SS, 0), (W * SS, 0), (W * SS, H * SS), ((W - BOT_X) * SS, H * SS)], fill=255)
        layer = Image.new('RGB', (W, H)); layer.paste(ph, (W - cw, 0))
        im.paste(layer, (0, 0), mask.resize((W, H), Image.LANCZOS))
        sm = Image.new('L', big, 0)
        ImageDraw.Draw(sm).polygon([((W - TOP_X - STRIPE) * SS, 0), ((W - TOP_X) * SS, 0),
                                    ((W - BOT_X) * SS, H * SS), ((W - BOT_X - STRIPE) * SS, H * SS)], fill=255)
        im.paste(Image.new('RGB', (W, H), st['accent']), (0, 0), sm.resize((W, H), Image.LANCZOS))
        d = ImageDraw.Draw(im)
        ic = icons[seg]; im.paste(ic, (LX, LOGO_Y), ic)
        vc(d, LX + LOGO_H + 12, LOGO_Y, LOGO_H, 'Revenue CRM', font(F_BOLD, 30), BLACK)
        lines = copy[lang]
        # 見出し：斜めの線の手前50pxまでに収まる大きさ（64px〜40px）
        limit = W - TOP_X - STRIPE - 50
        size = 64
        while True:
            fh = font(F_BLACK, size)
            if LX + max(d.textlength(s, font=fh) for s in lines) + 44 <= limit or size <= 40: break
            size -= 2
        bh = round(size * 1.45)
        total = len(lines) * bh + (len(lines) - 1) * 14 + 22 + 52
        top_area = LOGO_Y + LOGO_H
        y = top_area + (H - top_area - total) // 2 - 6
        for s in lines:
            bar(d, LX, y, s, fh, 22, bh, WHITE, BLACK)
            y += bh + 14
        tag = CATEGORY[meta['category']][lang]
        if seg == 'b2c': tag = f"{SCHOOL[lang]} ｜ {tag}" if lang == 'ja' else f"{SCHOOL[lang]} | {tag}"
        bar(d, LX, y + 8, tag, font(F_BOLD, 28), 18, 52, st['accent'], WHITE)
        os.makedirs(os.path.join(OUT, lang), exist_ok=True)
        out = os.path.join(OUT, lang, f'{slug}{SUFFIX}.webp')
        im.save(out, 'WEBP', quality=86, method=6)
        outs[lang] = out
    return outs, x0

OVERRIDES = {k: v for k, v in json.load(open(os.path.join(ROOT, 'scripts/data/crm-media-thumb-x0.json'), encoding='utf-8')).items() if not k.startswith('_')}

def main():
    copy = json.load(open(os.path.join(ROOT, 'scripts/data/crm-media-thumb-copy.json'), encoding='utf-8'))
    names = hero_filenames()
    logo_dir = os.path.join(ROOT, 'public/images/crm/logo')
    icons = {k: Image.open(os.path.join(logo_dir, v['icon'])).convert('RGBA').resize((LOGO_H, LOGO_H), Image.LANCZOS) for k, v in STYLE.items()}
    global SUFFIX
    args = sys.argv[1:]
    if '--suffix' in args:
        i = args.index('--suffix'); SUFFIX = args[i + 1]; del args[i:i + 2]
    placeholder = '--placeholder' in args
    args = [a for a in args if a != '--placeholder']
    only = set(args)
    made, skipped = [], []
    for f in sorted(os.listdir(os.path.join(ROOT, 'src/content/crm-media/ja'))):
        slug = f[:-3]
        if only and slug not in only: continue
        photo = os.path.join(HERO, names.get(slug, slug) + '.webp')
        if slug not in copy:
            skipped.append(slug); continue
        if not os.path.exists(photo):
            if not (placeholder and only):
                skipped.append(slug); continue
            photo = None
        meta = front(os.path.join(ROOT, 'src/content/crm-media/ja', f))
        _, x0 = make(slug, meta, copy[slug], photo, icons)
        made.append(slug)
        print(f'made {slug} (x0={x0})', flush=True)
    print(f'\n{len(made)} made, {len(skipped)} skipped (no photo): {", ".join(skipped)}')

if __name__ == '__main__':
    main()
