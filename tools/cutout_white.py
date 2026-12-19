"""단색 배경 캐릭터 그림의 배경을 지워서, 배경 없는 PNG와 흰 배경 확인용 그림을 만든다.

사용: py -3 tools/cutout_white.py <출력 폴더> <입력.png> [<입력.png> ...]
결과: <이름>_cutout.png (배경 투명), <이름>_white.png (흰 배경 위)
"""
import sys
from pathlib import Path

from PIL import Image

from cutout_preview import cut_out


def main(out_dir: str, *srcs: str):
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    for s in srcs:
        p = Path(s)
        cut, _ = cut_out(Image.open(p))
        cut.save(out / f"{p.stem}_cutout.png")
        white = Image.new("RGBA", cut.size, (255, 255, 255, 255))
        white.alpha_composite(cut)
        white.convert("RGB").save(out / f"{p.stem}_white.png")
        print("saved", out / f"{p.stem}_white.png")


if __name__ == "__main__":
    main(sys.argv[1], *sys.argv[2:])
