"""Ask a Gemini text model to build files from a request + source files (one shot).

Usage:
  py -3 tools/gemini_build.py --request handoff/x.md --out-dir wireframes/foo \
      --include a.js --include b.md [--model gemini-3.1-pro-preview]

Gemini answers with blocks:
  === FILE: name.ext ===
  ...contents...
  === END ===
Each block is written into --out-dir (only plain names or sub-paths inside it).
The raw answer is kept as <out-dir>/_gemini_raw.md. The API key comes from
GEMINI_API_KEY (same lookup as nano_banana.py) and is never printed.
Only the Python standard library is used.
"""
import argparse, json, os, re, sys, time, urllib.error, urllib.request

sys.path.insert(0, os.path.dirname(__file__))
from nano_banana import get_key  # noqa: E402

API = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"

RULES = """
너는 이 프로젝트의 프로토타입을 만드는 개발자다. 아래 요청서와 원본 파일을 읽고, 요청서가 말하는 새 시안의 파일을 **전부** 만들어라.
- 컴퓨터나 브라우저를 쓸 수 없으니 실행·스크린샷 확인은 하지 않는다. 대신 코드를 꼼꼼히 머릿속으로 점검한다.
- 원본 파일을 바탕으로 고쳐 쓰되, 새 시안 폴더에 들어갈 **모든 파일의 전체 내용**을 출력한다(바뀌지 않은 파일도 전부).
- 출력 형식(반드시 지킬 것):
=== FILE: 파일이름 ===
(파일 전체 내용)
=== END ===
- 파일 블록 뒤에 decisions.md 블록을 꼭 넣는다: 무엇을 만들었는지, 문서와 다르게 한 점, 못 한 것.
- 마지막에 `결과: 못 돌림 (브라우저 실행 불가)` 한 줄.
"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--request", required=True)
    ap.add_argument("--out-dir", required=True)
    ap.add_argument("--include", action="append", default=[])
    ap.add_argument("--model", default="gemini-3.1-pro-preview")
    a = ap.parse_args()

    key = get_key()
    if not key:
        sys.exit("GEMINI_API_KEY 가 없습니다.")

    text = RULES + "\n\n# 요청서\n" + open(a.request, encoding="utf-8").read()
    for path in a.include:
        text += f"\n\n# 원본 파일: {path}\n```\n" + open(path, encoding="utf-8").read() + "\n```"

    body = json.dumps({
        "contents": [{"role": "user", "parts": [{"text": text}]}],
        "generationConfig": {"maxOutputTokens": 65536, "temperature": 0.6},
    }).encode()
    req = urllib.request.Request(API.format(model=a.model), data=body, method="POST",
                                 headers={"x-goog-api-key": key, "Content-Type": "application/json"})
    t0 = time.time()
    try:
        with urllib.request.urlopen(req, timeout=1500) as r:
            res = json.loads(r.read())
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code}: {e.read().decode(errors='replace')[:500]}")

    cand = res.get("candidates", [{}])[0]
    answer = "".join(p.get("text", "") for p in cand.get("content", {}).get("parts", []) if not p.get("thought"))
    os.makedirs(a.out_dir, exist_ok=True)
    open(os.path.join(a.out_dir, "_gemini_raw.md"), "w", encoding="utf-8").write(answer)

    root = os.path.abspath(a.out_dir)
    written = []
    for name, content in re.findall(r"^=== FILE: (.+?) ===\n(.*?)^=== END ===", answer, re.S | re.M):
        dest = os.path.abspath(os.path.join(root, name.strip()))
        if not dest.startswith(root + os.sep):
            print("skip (outside folder):", name)
            continue
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        open(dest, "w", encoding="utf-8").write(content.rstrip("\n") + "\n")
        written.append((name.strip(), content.count("\n") + 1))

    print(f"model={a.model} seconds={time.time() - t0:.0f} finish={cand.get('finishReason')} "
          f"tokens={res.get('usageMetadata', {}).get('candidatesTokenCount')}")
    for n, lines in written:
        print(f"  {n}: {lines} lines")
    print(answer.strip().splitlines()[-1] if answer.strip() else "(빈 답)")


if __name__ == "__main__":
    main()
