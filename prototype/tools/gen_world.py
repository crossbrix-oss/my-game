import os, json, base64, io, time, urllib.request, urllib.error, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
MODEL="gemini-3-pro-image"
URL=f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
FOE="/home/user/my-game/art/sprites/foes/raw"; BG="/home/user/my-game/art/bg/raw"
REF=Image.open("/home/user/my-game/art/sprites/doyun_warm/raw/idle_a.png").convert("RGB"); REF.thumbnail((1200,1200))
b=io.BytesIO(); REF.save(b,"PNG"); REF64=base64.b64encode(b.getvalue()).decode()
STYLE=("STYLE: true PIXEL ART matching the attached sprite sheet exactly (same pixel size, same rendering): crisp hard square pixels, no anti-aliasing, no blur; "
"BOLD THICK dark-brown outline (2 pixels) around the silhouette and major shapes; WARM rich saturated palette with warm orange-gold rim light from one side, "
"clear cel-style shading with 3 to 4 tones per material and a few dithered transitions. Japanese urban-folklore horror mood, creepy but charming, original design. ")
FOE_T=("The attached image is ONLY a style reference (it shows the hero; do NOT draw the hero). Draw an enemy SPRITE SHEET for a 2D side-view battle game: "
"one horizontal row of 2 frames in two equal-width cells with a wide empty gap, nothing touching the other frame: frame 1 IDLE pose, frame 2 ATTACK pose (lunging or striking toward the LEFT). "
"The monster FACES LEFT in both frames, same size, same ground line. "+STYLE+
"Monster: {desc} Flat solid pure green (#00ff00) background, nothing else. No ground shadow, no text, no borders, no grid lines.")
FOES={
 "fox":"KITSUNEBI fox-fire spirit: a lean fox whose body is made of flickering blue-white ghost flame (#3ff0e0 to white core), hollow glowing eyes, three flame tails curling behind it, floating slightly above the ground. About 60% of a human's height.",
 "kappa":"KAPPA river imp: hunched green-skinned amphibian humanoid, turtle shell on its back, a water-filled dish plate on top of its head ringed with stringy wet hair, yellow beak, webbed clawed hands, dripping water, wearing a torn rope belt. About 70% of a human's height.",
 "weasel":"KAMAITACHI sickle weasel: a sleek tan weasel standing on hind legs in a fighting crouch, its forearms end in long curved steel sickle blades, swirling wind streaks around it, sharp red eyes. About 55% of a human's height.",
 "oni":"wandering ONI brute (elite): towering red-skinned ogre with two ivory horns, wild black mane, tusks, glaring yellow eyes, wearing a tattered dark work jacket and a tiger-pattern loincloth, dragging a huge spiked iron club (kanabo) with chains wrapped on his wrist. About 130% of a human's height, very bulky.",
 "umbrella":"AMAGASA boss umbrella spirit: a huge old oiled-paper umbrella yokai, crimson and torn, with one giant bloodshot eye in the canopy and a long pink tongue, standing on a single hairy leg with a wooden sandal (geta), rain dripping off the canopy, broken ribs poking out. About 120% of a human's height.",
 "chochin":"CHOCHIN-OBAKE paper lantern ghost: a red and cream paper lantern split open into a grinning mouth with a long lolling tongue, one huge eye, warm candle glow from inside, hanging from a short broken pole, floating. About 50% of a human's height.",
 "ittan":"ITTAN-MOMEN: a long strip of white cotton cloth floating and rippling through the air like a ribbon, with two narrow glowing pink eyes near its top end, one end forming grasping hand-like folds. About as long as a human is tall.",
 "spider":"JOROGUMO spider-woman (elite): an elegant pale woman with long black hair in a dark purple kimono with gold spider-lily patterns, smiling eerily, whose lower body becomes a large dark purple spider abdomen with eight long jointed legs, silver threads hanging from her fingers. About 120% of a human's height. Not sexualized, fully clothed.",
}
BG_T=("Draw a wide side-view BATTLE BACKGROUND for a 2D pixel art game (no characters, no creatures, no people). "
"Use the same pixel art rendering as the attached reference (crisp hard pixels, thick dark outlines on big shapes, warm cel shading), but a full scene. "
"Composition: camera at street level looking straight at the scene; the bottom 22% of the image is a flat open ground area where fighters will stand (left and right halves both empty and clear); "
"the middle and top hold the scenery with depth. Keep the center slightly darker so characters stand out. "
"Palette: warm amber and orange lantern light mixed with neon hot pink (#ff3fa0) and neon cyan (#3ff0e0) signs; signs show only abstract glowing shapes or symbols, NO readable letters or words. "
"Scene: {desc} No text, no UI, no border, no watermark.")
BGS={
 "alley":"a narrow back alley of a neon-soaked Japanese-style night city called Shin-Edo: wet asphalt reflecting lights, rain puddles, stacked old wooden two-story buildings with tin roofs, hanging red paper lanterns, tangled electric wires overhead, vending machine glow, a small stone shrine with a tiny red torii tucked in a corner, light drizzle.",
 "shrine":"a forgotten shrine back street at night in the same city: crooked stone steps, a weathered vermilion torii gate, rows of stone lanterns, overgrown moss, spider webs strung between power lines, a few flickering neon signs on the buildings behind, faint purple mist, ominous.",
 "plaza":"a flooded rain-soaked crossroads plaza under heavy rain at night: hundreds of abandoned broken umbrellas scattered on the wet ground and caught on wires, giant neon billboards (abstract shapes only) glowing pink and cyan behind, a big elevated train track overhead, dramatic downpour streaks, eerie and climactic.",
}
def call(parts,ar):
    body=json.dumps({"contents":[{"parts":parts}],"generationConfig":{"responseModalities":["IMAGE"],"imageConfig":{"aspectRatio":ar}}}).encode()
    req=urllib.request.Request(URL,data=body,method="POST",headers={"x-goog-api-key":os.environ["GEMINI_API_KEY"],"Content-Type":"application/json"})
    with urllib.request.urlopen(req,timeout=300) as r: return json.loads(r.read())
def gen(job):
    kind,k,v=job
    if kind=="foe": prompt=FOE_T.format(desc=FOES[k]); ar="16:9"; out=f"{FOE}/{k}_{v}.png"
    else: prompt=BG_T.format(desc=BGS[k]); ar="16:9"; out=f"{BG}/{k}_{v}.png"
    parts=[{"inlineData":{"mimeType":"image/png","data":REF64}},{"text":prompt}]; log=[]
    for t in range(5):
        try: resp=call(parts,ar)
        except urllib.error.HTTPError as e: log.append(f"HTTP {e.code}"); time.sleep(10+5*t); continue
        except Exception as e: log.append(repr(e)); continue
        for c in resp.get("candidates",[]):
            for p in (c.get("content") or {}).get("parts",[]):
                d=p.get("inlineData") or p.get("inline_data")
                if d and d.get("data"):
                    img=Image.open(io.BytesIO(base64.b64decode(d["data"]))); img.save(out); return kind,k,v,img.size,log
        log.append("no image")
    return kind,k,v,None,log
jobs=[("foe",k,v) for k in FOES for v in "ab"]+[("bg",k,v) for k in BGS for v in "ab"]
with ThreadPoolExecutor(8) as ex:
    for r in ex.map(gen,jobs): print(*r,flush=True)
with open(f"{FOE}/../prompts.md","w") as f:
    f.write(f"# Enemy sprites (Nano Banana `{MODEL}`)\n\nStyle reference: art/sprites/doyun_warm/raw/idle_a.png (our own hero sheet).\n\n")
    for k in FOES: f.write(f"## {k}\n\n```\n{FOE_T.format(desc=FOES[k])}\n```\n\n")
with open(f"{BG}/../prompts.md","w") as f:
    f.write(f"# Battle backgrounds (Nano Banana `{MODEL}`)\n\n")
    for k in BGS: f.write(f"## {k}\n\n```\n{BG_T.format(desc=BGS[k])}\n```\n\n")
