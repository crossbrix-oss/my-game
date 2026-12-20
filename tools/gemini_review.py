"""Ask a Gemini text model to review code (read only, one shot).

Usage:
  py -3 tools/gemini_review.py --request handoff/x.md --out wireframes/foo/handoff/review.md \
      --include a.js --include b.diff [--model gemini-3.1-pro-preview]

Unlike gemini_build.py this writes nothing but the answer file (--out).
The API key comes from GEMINI_API_KEY (same lookup as nano_banana.py) and is never printed.
Only the Python standard library is used.
"""
import argparse, json, os, sys, time, urllib.error, urllib.request

sys.path.insert(0, os.path.dirname(__file__))
from nano_banana import get_key  # noqa: E402

API = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"

RULES = """
너는 이 프로젝트의 코드 검수자다. 아래 요청서와 파일을 읽고 버그를 찾아라.
- 컴퓨터나 브라우저를 쓸 수 없다. 코드를 머릿속으로 실행해 보며 점검한다.
- 파일을 새로 쓰거나 고친 코드 전체를 출력하지 않는다. 지적과 짧은 수정 제안만 쓴다.
- 확실하지 않은 지적은 '추정'이라고 표시한다. 없는 문제를 지어내지 않는다.
- 한국어로 쓴다.
"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--request", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--include", action="append", default=[])
    ap.add_argument("--model", default="gemini-3.1-pro-preview")
    a = ap.parse_args()

    key = get_key()
    if not key:
        sys.exit("GEMINI_API_KEY 가 없습니다.")

    text = RULES + "\n\n# 요청서\n" + open(a.request, encoding="utf-8").read()
    for path in a.include:
        text += f"\n\n# 파일: {path}\n```\n" + open(path, encoding="utf-8").read() + "\n```"

    body = json.dumps({
        "contents": [{"role": "user", "parts": [{"text": text}]}],
        "generationConfig": {"maxOutputTokens": 32768, "temperature": 0.2},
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
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    open(a.out, "w", encoding="utf-8").write(answer)
    print(f"model={a.model} seconds={time.time() - t0:.0f} finish={cand.get('finishReason')} "
          f"tokens={res.get('usageMetadata', {}).get('candidatesTokenCount')} -> {a.out}")


if __name__ == "__main__":
    main()
