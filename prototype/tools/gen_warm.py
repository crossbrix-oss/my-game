import os, json, base64, io, time, urllib.request, urllib.error, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
MODEL="gemini-3-pro-image"
URL=f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
OUT="/home/user/my-game/art/sprites/doyun_warm/raw"
REF="/home/user/my-game/art/concept/doyun_sheet/doyun_turnaround.png"
ref=Image.open(REF).convert("RGB"); ref.thumbnail((1600,1600)); b=io.BytesIO(); ref.save(b,"PNG")
ref_b64=base64.b64encode(b.getvalue()).decode()
BASE=("The attached image is ONLY an identity reference (face, hair, outfit, sword). Keep exactly this character: "
"slim adult swordsman in his late twenties, neatly combed short black hair with a side part, plain black suit, white shirt, black tie, black shoes, "
"a katana in a black lacquered scabbard worn at his left hip with a bright red cord and tassel. "
"Draw a game SPRITE SHEET in true PIXEL ART: one horizontal row of {n} animation frames, evenly spaced in equal-width cells with wide empty gaps; every frame including the sword and effects stays completely inside its own cell and never touches a neighbor. "
"Each frame is drawn on a 96x96 pixel grid (character about 86 pixels tall) and shown enlarged with crisp hard square pixels, no anti-aliasing, no blur. "
"STYLE: BOLD THICK dark-brown outline (2 pixels wide) around the whole silhouette and around major shapes (head, arms, hands, legs, sword), like a hand-inked storybook game sprite; "
"WARM, rich, saturated palette of about 28 colors: the black suit is painted in warm charcoal and deep plum-brown with warm orange-gold rim light from one side, the white shirt is cream, skin is warm peach with rosy shadows, hair is warm dark brown-black with an amber highlight, lacquer and shoes have golden highlights; "
"clear cel-style shading with 3 to 4 tones per material and a few dithered transitions; readable face with a visible eye. "
"Effects only where stated, in neon cyan (#3ff0e0) and hot pink (#ff3fa0). "
"Side view, character FACING RIGHT in every frame, feet on the same ground line, same size in every frame. "
"Flat solid pure green (#00ff00) background, nothing else. No ground shadow, no text, no numbers, no borders, no grid lines. "
"Animation: {anim}")
ANIMS={
 "idle":(4,"IDLE breathing loop: standing relaxed ready stance, left hand on the scabbard near the guard, right hand resting near the hilt, ready to quick-draw. Frames differ subtly: shoulders and chest rise and fall by one pixel, tie and hair strands sway slightly."),
 "slash":(6,"QUICK-DRAW SLASH (iaijutsu): 1 crouch low gripping the hilt, 2 lunging forward drawing the blade, 3 full horizontal cut with the arm extended right and a wide neon cyan crescent slash trail, 4 follow-through with the blade low behind and fading trail, 5 straightening up sliding the blade back into the scabbard, 6 back to ready stance."),
 "parry":(4,"PARRY: 1 drawing the blade up into a guard in front of the face, 2 blade clashing upward with a burst of neon pink and cyan sparks at the blade, 3 pushing the attack away with a strong swing outward, small fading sparks, 4 lowering the blade back to guard."),
 "hit":(3,"HIT REACTION: 1 struck in the chest, head snapping back, body bent backward, one foot sliding back, 2 staggering hunched forward clutching the scabbard, 3 recovering upright into the ready stance."),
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
    f.write(f"# Doyun warm bold-outline pixel sprites (Nano Banana, model `{MODEL}`)\n\nReference: art/concept/doyun_sheet/doyun_turnaround.png\n\n")
    for k,(n,a) in ANIMS.items(): f.write(f"## {k} ({n} frames)\n\n```\n{BASE.format(n=n,anim=a)}\n```\n\n")
