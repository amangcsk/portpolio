# 스토리북·글(html) 안에 들어 있는 첫 그림을 뽑아 표지(_thumbs/.../이름_cover.webp)로 만듭니다.
# 이미 있는 표지는 건너뜁니다. 사용: python make-covers.py
import re, base64, io, glob, os, sys
from PIL import Image
root = os.path.dirname(os.path.abspath(__file__))
pat = re.compile(r'data:image/(?:webp|png|jpe?g);base64,([A-Za-z0-9+/=]{2000,})')
made = skipped = nopic = 0
files = glob.glob(os.path.join(root, 'storyboard', '**', '*.html'), recursive=True) + \
        glob.glob(os.path.join(root, 'stories', '**', '*.html'), recursive=True)
for f in sorted(files):
    rel = os.path.relpath(f, root).replace('\\', '/')
    out = os.path.join(root, '_thumbs', rel[:-5] + '_cover.webp')
    if os.path.exists(out): skipped += 1; continue
    s = open(f, encoding='utf-8', errors='ignore').read()
    m = pat.search(s)
    if not m: nopic += 1; print('그림 없음:', rel); continue
    im = Image.open(io.BytesIO(base64.b64decode(m.group(1)))).convert('RGB')
    w, h = im.size; tw = min(w, int(h * 4 / 3)); th = int(tw * 3 / 4)   # 4:3 가운데 자르기
    l, t = (w - tw) // 2, (h - th) // 2
    im = im.crop((l, t, l + tw, t + th)).resize((480, 360), Image.LANCZOS)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    im.save(out, 'WEBP', quality=78)
    made += 1; print('표지 만듦:', rel)
print(f'완료: 새로 {made}, 건너뜀 {skipped}, 그림 없음 {nopic}')
