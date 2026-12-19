"""단색 배경 캐릭터 그림의 배경을 지우고(누끼), 외곽선·질감 처리 예시를 한 장에 모아 보여 준다.

사용: py -3 tools/cutout_preview.py <입력.png> <출력 폴더>
결과: <이름>_cutout.png (배경 없는 원본), <이름>_preview.png (처리 방법 비교 한 장)
게임에 그대로 쓰는 최종 처리 도구가 아니라, 어떤 처리가 어울리는지 보는 시험용이다.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont


def cut_out(img: Image.Image) -> Image.Image:
    rgb = np.asarray(img.convert("RGB")).astype(np.float32)
    h, w, _ = rgb.shape
    corners = np.concatenate([rgb[:8, :8].reshape(-1, 3), rgb[:8, -8:].reshape(-1, 3)])
    bg = np.median(corners, axis=0)
    dist = np.sqrt(((rgb - bg) ** 2).sum(axis=2))
    near = dist < 40  # 배경색에 가까운 픽셀

    # 가장자리에서 이어진 배경만 지운다 (안쪽의 비슷한 색은 남긴다)
    region = np.zeros_like(near)
    region[0, :], region[-1, :], region[:, 0], region[:, -1] = near[0, :], near[-1, :], near[:, 0], near[:, -1]
    while True:
        grown = region.copy()
        grown[1:, :] |= region[:-1, :]
        grown[:-1, :] |= region[1:, :]
        grown[:, 1:] |= region[:, :-1]
        grown[:, :-1] |= region[:, 1:]
        grown &= near
        if (grown == region).all():
            break
        region = grown

    # 경계는 색 거리로 부드럽게
    alpha = np.where(region, 0.0, 1.0)
    edge = np.asarray(Image.fromarray((region * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5))) > 0
    soft = np.clip((dist - 20) / 40, 0, 1)
    alpha = np.where(edge & ~region, np.minimum(alpha, soft), alpha)
    out = np.dstack([rgb, alpha * 255]).astype(np.uint8)
    return Image.fromarray(out, "RGBA"), tuple(int(c) for c in bg)


def outline(cut: Image.Image, px: int, color) -> Image.Image:
    a = cut.getchannel("A").point(lambda v: 255 if v > 100 else 0)
    grown = a.filter(ImageFilter.MaxFilter(px * 2 + 1)).filter(ImageFilter.GaussianBlur(0.8))
    base = Image.new("RGBA", cut.size, color + (0,))
    base.putalpha(grown)
    base.alpha_composite(cut)
    return base


def glow(cut: Image.Image, color) -> Image.Image:
    a = cut.getchannel("A")
    g = a.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(18))
    base = Image.new("RGBA", cut.size, color + (0,))
    base.putalpha(g.point(lambda v: int(v * 0.9)))
    base.alpha_composite(cut)
    return base


def grain(cut: Image.Image, amount: float = 0.07, seed: int = 1) -> Image.Image:
    arr = np.asarray(cut).astype(np.float32)
    rng = np.random.default_rng(seed)
    noise = rng.normal(0, 1, arr.shape[:2])
    noise = np.asarray(Image.fromarray(((noise + 3) / 6 * 255).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))).astype(np.float32) / 255 - 0.5
    arr[..., :3] = np.clip(arr[..., :3] * (1 + noise[..., None] * amount * 4), 0, 255)
    return Image.fromarray(arr.astype(np.uint8), "RGBA")


def darker(c, f=0.35):
    return tuple(int(v * f) for v in c)


def stage_bg(size) -> Image.Image:
    """게임 전투 배경 대신 쓰는 어두운 임시 배경 (그라데이션 + 큰 얼룩)."""
    w, h = size
    y = np.linspace(0, 1, h)[:, None]
    top, bottom = np.array([34, 38, 58]), np.array([70, 58, 62])
    arr = np.broadcast_to(top + (bottom - top) * y[..., None], (h, w, 3)).copy()
    rng = np.random.default_rng(7)
    for _ in range(6):
        cx, cy, r = rng.uniform(0, w), rng.uniform(0, h), rng.uniform(w * 0.15, w * 0.35)
        yy, xx = np.ogrid[:h, :w]
        m = np.exp(-(((xx - cx) ** 2 + (yy - cy) ** 2) / (2 * r * r)))
        arr += m[..., None] * rng.uniform(-25, 30, 3)
    return Image.fromarray(arr.clip(0, 255).astype(np.uint8)).convert("RGBA")


def main(src: str, out_dir: str):
    src_p, out = Path(src), Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    img = Image.open(src_p)
    cut, bg = cut_out(img)
    cut.save(out / f"{src_p.stem}_cutout.png")

    variants = [
        ("1. 누끼만", cut),
        ("2. 얇은 진한색 외곽선", outline(cut, 4, darker(bg))),
        ("3. 흰 스티커 외곽선", outline(cut, 12, (250, 247, 240))),
        ("4. 종이 질감 + 얇은 외곽선", outline(grain(cut), 4, darker(bg))),
        ("5. 영혼 표시: 대표색 빛", glow(grain(cut), tuple(min(255, int(v * 1.5)) for v in bg))),
        ("6. 대표색 카드 위", None),
    ]
    tw = 360
    th = int(img.height * tw / img.width)
    pad, label_h = 24, 44
    sheet = Image.new("RGBA", (pad + 3 * (tw + pad), pad + 2 * (th + label_h + pad)), (24, 24, 28, 255))
    stage = stage_bg((tw, th))
    try:
        font = ImageFont.truetype("C:/Windows/Fonts/malgunbd.ttf", 20)
    except OSError:
        font = ImageFont.load_default()
    draw = ImageDraw.Draw(sheet)
    for i, (label, im) in enumerate(variants):
        x = pad + (i % 3) * (tw + pad)
        y = pad + (i // 3) * (th + label_h + pad)
        if im is None:  # 대표색 카드: 원래 배경색 둥근 카드 + 흰 테두리, 위에 누끼
            card = stage.copy()
            m = Image.new("L", (tw, th), 0)
            ImageDraw.Draw(m).rounded_rectangle([14, 14, tw - 14, th - 14], radius=26, fill=255)
            layer = Image.new("RGBA", (tw, th), bg + (255,))
            card.paste(Image.new("RGBA", (tw, th), (250, 247, 240, 255)), (0, 0), m.filter(ImageFilter.MaxFilter(9)))
            card.paste(layer, (0, 0), m)
            small = cut.resize((tw - 28, th - 28), Image.LANCZOS)
            inner = Image.new("RGBA", (tw, th), (0, 0, 0, 0))
            inner.paste(small, (14, 14))
            inner.putalpha(Image.fromarray(np.minimum(np.asarray(inner.getchannel("A")), np.asarray(m))))
            card.alpha_composite(inner)
            tile = card
        else:
            tile = stage.copy()
            tile.alpha_composite(im.resize((tw, th), Image.LANCZOS))
        sheet.alpha_composite(tile, (x, y))
        draw.text((x, y + th + 10), label, font=font, fill=(235, 235, 235))
    sheet.convert("RGB").save(out / f"{src_p.stem}_preview.png")
    print("saved", out / f"{src_p.stem}_preview.png")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
