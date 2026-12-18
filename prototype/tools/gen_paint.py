import os, json, base64, io, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
MODEL="gemini-3-pro-image"
URL=f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
OUT="/home/user/my-game/art/sprites/doyun_paint/raw"
REF="/home/user/my-game/art/concept/doyun_sheet/doyun_turnaround.png"
ref=Image.open(REF).convert("RGB"); ref.thumbnail((1600,1600)); b=io.BytesIO(); ref.save(b,"PNG")
ref_b64=base64.b64encode(b.getvalue()).decode()
BASE=("The attached image is ONLY an identity reference (face, hair, outfit, sword). Keep exactly this character but repaint him in a completely different rendering style: "
"slim adult swordsman in his late twenties, neatly combed short black hair with a side part, sharp calm eyes, plain black suit, white shirt, black tie, black shoes, "
"katana in a black lacquered scabbard worn at his left hip with a bright red cord and tassel. "
"STYLE: high-resolution hand-painted 2D console game battle sprite (NOT pixel art). Confident hand-inked dark brown outlines of varying weight, crisp clean edges; "
"rich painterly shading with soft gradients plus sharp cel-cut shadows, warm bounced light, small bright specular highlights on hair, shoes, lacquer and steel; "
"fabric folds drawn with care, slightly stylized heroic anatomy with expressive hands; saturated, warm, storybook-like colors — the black suit is painted in deep blue-black and warm charcoal with cool rim light, skin warm peach. "
"Elegant anime face with large clear eyes, readable at small size. Figure about 7 heads tall. "
"SHEET: one horizontal row of {n} animation key frames, evenly spaced in equal-width cells with wide empty gaps; every frame including the sword and effects stays completely inside its own cell and never touches a neighbor. "
"Side view, character FACING RIGHT in every frame, feet on the same ground line, same size in every frame. "
"Flat solid pure magenta (#ff00ff) background, nothing else. No ground shadow, no text, no numbers, no borders, no grid lines. "
"Animation: {anim}")
ANIMS={
 "idle":(4,"IDLE breathing loop: relaxed ready stance, left hand on the scabbard near the guard, right hand near the hilt. Frames differ subtly: chest and shoulders rise and fall, tie and hair strands sway."),
 "slash":(6,"QUICK-DRAW SLASH: 1 crouch low gripping the hilt, 2 lunging forward drawing the blade, 3 full horizontal cut with the arm extended right and a compact glowing neon cyan (#3ff0e0) crescent slash trail, 4 follow-through with the blade low and a fading trail, 5 straightening up sliding the blade back into the scabbard, 6 back to ready stance."),
 "parry":(4,"PARRY: 1 blade drawn up into a guard in front of the face, 2 blade clashing with a bright burst of neon pink (#ff3fa0) and cyan sparks, 3 knocking the attack away with a strong outward swing and fading sparks, 4 lowering the blade back to guard."),
 "hit":(3,"HIT REACTION: 1 struck in the chest, head snapping back, body bent backward, one foot sliding back, 2 staggering hunched forward, 3 recovering upright into the ready stance."),
}
def call(prompt,ar):
    parts=[{"inlineData":{"mimeType":"image/png","data":ref_b64}},{"text":prompt}]
    body=json.dumps({"contents":[{"parts":parts}],"generationConfig":{"responseModalities":["IMAGE"],"imageConfig":{"aspectRatio":ar}}}).encode()
    req=urllib.request.Request(URL,data=body,method="POST",headers={"x-goog-api-key":os.environ["GEMINI_API_KEY"],"Content-Type":"application/json"})
    with urllib.request.urlopen(req,timeout=300) as r: return json.loads(r.read())
def gen(job):
    k,v=job; n,a=ANIMS[k]; ar={3:"16:9",4:"21:9",6:"21:9"}[n]; log=[]
    for t in range(5):
        try: resp=call(BASE.format(n=n,anim=a),ar)
        except urllib.error.HTTPError as e: log.append(f"HTTP {e.code}"); time.sleep(10); continue
        except Exception as e: log.append(repr(e)); continue
        for c in resp.get("candidates",[]):
            for p in (c.get("content") or {}).get("parts",[]):
                d=p.get("inlineData") or p.get("inline_data")
                if d and d.get("data"):
                    img=Image.open(io.BytesIO(base64.b64decode(d["data"]))); path=f"{OUT}/{k}_{v}.png"; img.save(path); return k,v,path,img.size,log
        log.append("no image")
    return k,v,None,None,log
jobs=[(k,v) for k in ANIMS for v in "ab"]
with ThreadPoolExecutor(8) as ex:
    for r in ex.map(gen,jobs): print(*r,flush=True)
with open(f"{OUT}/../prompts.md","w") as f:
    f.write(f"# Doyun painted battle sprites (Nano Banana, model `{MODEL}`)\n\nReference: art/concept/doyun_sheet/doyun_turnaround.png (identity only). Style described in words only; no reference screenshots were sent to the generator.\n\n")
    for k,(n,a) in ANIMS.items(): f.write(f"## {k} ({n} frames)\n\n```\n{BASE.format(n=n,anim=a)}\n```\n\n")
