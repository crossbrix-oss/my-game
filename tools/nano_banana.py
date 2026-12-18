"""Nano Banana (Gemini image model) one-shot image generator.

Usage:
  python tools/nano_banana.py --prompt "..." --out art/x.png [--ref a.png --ref b.png] [--ar 16:9] [--model ...] [--tries 5]
  python tools/nano_banana.py --prompt-file notes/prompt.txt --out art/x.png
  python tools/nano_banana.py --check          # only checks that the API key is reachable (prints nothing secret)

Only the Python standard library is used. The API key is read from the GEMINI_API_KEY
environment variable; on Windows it also falls back to the user-level variable in the
registry, so a newly set key works without restarting the app. The key is never printed.
"""
import argparse, base64, json, mimetypes, os, sys, time, urllib.error, urllib.request

DEFAULT_MODEL = "gemini-3-pro-image"
API = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"


def get_key():
    key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not key and os.name == "nt":
        try:
            import winreg
            with winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment") as k:
                key = str(winreg.QueryValueEx(k, "GEMINI_API_KEY")[0]).strip()
        except OSError:
            key = ""
    return key


def call(model, key, parts, ar):
    cfg = {"responseModalities": ["IMAGE"]}
    if ar:
        cfg["imageConfig"] = {"aspectRatio": ar}
    body = json.dumps({"contents": [{"parts": parts}], "generationConfig": cfg}).encode()
    req = urllib.request.Request(API.format(model=model), data=body, method="POST",
                                 headers={"x-goog-api-key": key, "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=300) as r:
        return json.loads(r.read())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--prompt")
    ap.add_argument("--prompt-file")
    ap.add_argument("--out")
    ap.add_argument("--ref", action="append", default=[], help="reference image (repeatable)")
    ap.add_argument("--ar", default=None, help="aspect ratio, e.g. 1:1 3:4 16:9 21:9")
    ap.add_argument("--model", default=os.environ.get("NANO_BANANA_MODEL", DEFAULT_MODEL))
    ap.add_argument("--tries", type=int, default=5)
    ap.add_argument("--check", action="store_true")
    a = ap.parse_args()

    key = get_key()
    if not key:
        sys.exit("GEMINI_API_KEY 가 없습니다. 사용자에게 키 등록을 요청하세요 (.claude/skills/nano-banana/SKILL.md 참고).")

    if a.check:
        req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{a.model}",
                                     headers={"x-goog-api-key": key})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                info = json.loads(r.read())
            print("OK", info.get("name"), "-", info.get("displayName", ""))
        except urllib.error.HTTPError as e:
            sys.exit(f"키 확인 실패: HTTP {e.code} ({a.model})")
        return

    prompt = a.prompt
    if a.prompt_file:
        with open(a.prompt_file, encoding="utf-8") as f:
            prompt = f.read()
    if not prompt or not a.out:
        sys.exit("--prompt(또는 --prompt-file)와 --out 이 필요합니다.")

    parts = []
    for p in a.ref:
        mime = mimetypes.guess_type(p)[0] or "image/png"
        with open(p, "rb") as f:
            parts.append({"inlineData": {"mimeType": mime, "data": base64.b64encode(f.read()).decode()}})
    parts.append({"text": prompt})

    log = []
    for t in range(a.tries):
        try:
            resp = call(a.model, key, parts, a.ar)
        except urllib.error.HTTPError as e:
            log.append(f"HTTP {e.code}")
            if e.code in (400, 401, 403, 404):
                break
            time.sleep(10 + 5 * t)
            continue
        except Exception as e:
            log.append(repr(e))
            continue
        for c in resp.get("candidates", []):
            for p in (c.get("content") or {}).get("parts", []):
                d = p.get("inlineData") or p.get("inline_data")
                if d and d.get("data"):
                    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
                    with open(a.out, "wb") as f:
                        f.write(base64.b64decode(d["data"]))
                    print("saved", a.out, "(model", a.model + ")")
                    return
        log.append("no image (" + str(resp.get("promptFeedback") or "") + ")")
    sys.exit("실패: " + "; ".join(log))


if __name__ == "__main__":
    main()
