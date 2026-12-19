"""AI가 그린 '픽셀 아트 느낌' 그림을 진짜 픽셀 아트로 정리한다.

하는 일
1. 흰 배경을 지운다 (가장자리와 이어진 흰색만).
2. 캐릭터만 남게 잘라 낸다.
3. 색을 정해진 개수로 줄인다 (번진 중간색 제거).
4. 정해진 키(픽셀 수)의 바둑판에 맞춰 칸마다 가장 많은 색 하나로 채운다.

사용: py -3 tools/pixel_cleanup.py <출력 폴더> <키(px) 또는 c<칸 크기>> <색 수> <입력.png> [<입력.png> ...]
   예: 160 = 키를 160칸으로 / c4 = 원본 4픽셀을 1칸으로
결과: <이름>_px.png (실제 크기 픽셀 아트, 배경 투명), <이름>_px_preview.png (4배 확대, 흰 배경)
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image


def remove_white(rgb: np.ndarray, tol: float = 28.0) -> np.ndarray:
    """가장자리와 이어진 흰색 영역을 True로 돌려준다."""
    near = np.sqrt(((rgb.astype(np.float32) - 255) ** 2).sum(axis=2)) < tol
    region = np.zeros_like(near)
    region[0, :], region[-1, :], region[:, 0], region[:, -1] = near[0, :], near[-1, :], near[:, 0], near[:, -1]
    while True:
        g = region.copy()
        g[1:, :] |= region[:-1, :]
        g[:-1, :] |= region[1:, :]
        g[:, 1:] |= region[:, :-1]
        g[:, :-1] |= region[:, 1:]
        g &= near
        if (g == region).all():
            return region
        region = g


def cleanup(src: Path, height: str, colors: int) -> Image.Image:
    rgb = np.asarray(Image.open(src).convert("RGB"))
    bg = remove_white(rgb)
    ys, xs = np.where(~bg)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    rgb, fg = rgb[y0:y1, x0:x1], ~bg[y0:y1, x0:x1]

    # 캐릭터 색만으로 팔레트를 만든다. 넓은 면의 색이 팔레트를 다 차지해 작은 색(띠, 끈)이
    # 사라지지 않도록, 비슷한 색을 묶은 뒤 '서로 다른 색'마다 한 번씩만 세어 고른다.
    cols = rgb[fg] // 8 * 8 + 4
    uniq, counts = np.unique(cols, axis=0, return_counts=True)
    uniq = uniq[counts >= 6]  # 경계의 번진 색(아주 적은 수)은 뺀다
    pal_img = Image.fromarray(uniq.reshape(1, -1, 3).astype(np.uint8)).quantize(colors=colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    palette = np.array(pal_img.getpalette()[: colors * 3]).reshape(-1, 3)
    idx = np.asarray(Image.fromarray(rgb).quantize(palette=pal_img, dither=Image.Dither.NONE))

    h, w = rgb.shape[:2]
    height = round(h / float(height[1:])) if height.startswith("c") else int(height)
    cell = h / height
    width = max(1, round(w / cell))
    ye = np.linspace(0, h, height + 1).astype(int)
    xe = np.linspace(0, w, width + 1).astype(int)
    out = np.zeros((height, width, 4), np.uint8)
    for j in range(height):
        for i in range(width):
            m = fg[ye[j]:ye[j + 1], xe[i]:xe[i + 1]]
            if m.mean() < 0.5:
                continue
            k = np.bincount(idx[ye[j]:ye[j + 1], xe[i]:xe[i + 1]][m], minlength=len(palette)).argmax()
            out[j, i, :3] = palette[k]
            out[j, i, 3] = 255
    return Image.fromarray(out, "RGBA")


def main(out_dir: str, height: str, colors: str, *srcs: str):
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    for s in srcs:
        p = Path(s)
        px = cleanup(p, height, int(colors))
        px.save(out / f"{p.stem}_px.png")
        big = px.resize((px.width * 4, px.height * 4), Image.NEAREST)
        prev = Image.new("RGBA", (big.width + 32, big.height + 32), (255, 255, 255, 255))
        prev.alpha_composite(big, (16, 16))
        prev.convert("RGB").save(out / f"{p.stem}_px_preview.png")
        print("saved", out / f"{p.stem}_px.png", px.size)


if __name__ == "__main__":
    main(*sys.argv[1:])
