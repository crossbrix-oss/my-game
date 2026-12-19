# 캐릭터 디자인 이어가기 — 「새벽닭이 울기 전에」 (Before the Rooster Crows)

이 대화에서 캐릭터 컨셉아트 작업을 이어서 해 줘. 지금까지 정한 내용은 아래와 같아.

## 게임 한 줄 요약
- 덱빌딩 로그라이크 + 타이밍 입력 턴제 전투 (슬레이 더 스파이어 류). PC 1920×1080.
- 주인공은 젊은 무당. 동네 사람들은 실존 위인의 환생이다. 주인공이 굿으로 그들에게서 **전생의 영혼(위인)을 빼내고, 그 영혼이 직접 싸운다.**
  - 그래서 전투 화면에는 동네 사람(강 사장, 라 선생)이 아니라 위인(무사시, 라스푸틴)이 나온다.
- 적은 몸을 얻은 한(원귀). 최종 보스는 대한(大恨). 주인공의 몸주(평생 지켜 주는 신)는 할머니다(주인공은 모름).

## 등장 위인 10명 (역할별)
- 탱커: 이순신, 잔 다르크
- 힐러: 나이팅게일, 라스푸틴 (타락시키는 의사)
- 딜러: 무사시 (패링 담당), 마리 퀴리, 베토벤, 반 고흐
- 서포터: 세종대왕, 클레오파트라
- 시작은 무사시 한 명뿐. 나머지는 해금 조건(발견 → 시험 → 한풀이)으로 섭외한다.

## 화풍 방향 (사용자가 한 말 그대로)
- "복장을 따라가지는 말고 화풍을 따라가야해. 그리고 캐릭터 비율도 첨부한 거랑 비슷하게 잡아주고"
- "좀 더 애니메이션 풍으로 해줘 화풍은 유지하되"
- 무사시: "날카로운인상의 검객이었으면 좋겟어" (특정 만화 스타일을 예로 들었지만, 저작권과 규칙 때문에 작품·작가 이름은 빼고 인상만 말로 풀었다)
- 06번 참고 그림(키아트)의 "이 느낌을 좀 더 넣어줘"
- 참고 그림 01~06은 이전 폴더의 design/art-reference/에 있다. 새 세션에서 필요하면 사용자에게 다시 받는다.

## 지켜야 할 규칙
- 그림은 나노바나나(gemini-3-pro-image) 스킬로 만든다. 실행은 `py -3 tools\nano_banana.py --prompt-file ... --ar 9:16 --out ...` (`python`은 안 됨).
- API 키(GEMINI_API_KEY)는 절대 출력·기록·커밋하지 않는다.
- 프롬프트에 다른 회사·게임·작가·작품 이름을 넣지 않는다. 화풍은 말로 풀어 쓴다. 다른 회사의 공식 그림을 참고 이미지로 넣지 않는다.
- 페르소나 시리즈 대표 모습(빨강·검정 UI, 타로, 가면 연출)은 쓰지 않는다.
- 그림이 괜찮은지는 사용자만 판단한다. 커밋은 사용자가 결과를 본 뒤에 한다. push는 시킬 때만 한다.
- 새로 정한 내용은 notes/decisions.md에 날짜와 사용자의 말 그대로 적는다.
- 사용자는 개발 경험이 없는 디자이너다. 쉬운 말로 설명한다.

## 지금까지 결과 (3차까지)
- 1차: 수채화·과슈 느낌, 차분하고 낮은 대비 → 너무 사실적이라 애니메이션풍 요청을 받았다.
- 2차: 애니메이션 얼굴로 바꿈.
- 3차 (현재 최신): 06번 키아트 느낌을 넣었다. 큰 반짝이는 눈, 머리카락 하이라이트, 따뜻한 호박색 역광, 청록 반사광, 빛 번짐, 빛 입자. 무사시는 날카로운 20대 후반 검객으로 바꿨다.
  - 고른 안: 주인공 v3_b, 무사시 v3_a, 라스푸틴 v3_b
  - 남은 아쉬움:
    - 흰 배경이라 키아트만큼 극적이지 않다.
    - 무사시의 짧은 칼이 허리가 아니라 손에 들려 있다.
    - 라스푸틴 손의 연기가 몸에서 떨어져 보인다.
- 사용자는 3차를 아직 승인하지 않았다.

## 캐릭터 설정 (3차 기준)
- **주인공**: 20대 중반 한국인 무당, 중성적인 인상.
  - 짧고 살짝 헝클어진 검은 머리, 날카롭지만 지친 눈.
  - 차콜 터틀넥, 검은 슬랙스, 낡은 흰 운동화. 그 위에 소매가 넓은 흰 의례용 긴 겉옷.
  - 소매에 오방색 띠, 손에 놋쇠 방울, 가슴에 노란 부적.
- **무사시**: 20대 후반, 마르고 단단한 체격, 늑대 같은 인상.
  - 각진 얼굴, 가늘고 매서운 눈, 뺨의 흉터, 거칠게 묶은 짧은 상투.
  - 해진 잿빛 기모노, 바랜 남색 하카마. 긴 칼은 오른손에, 짧은 칼은 왼쪽 허리에 찬다.
  - 영혼이라 옷자락 끝이 먹물처럼 풀리고, 노란 빛 입자가 떠다닌다.
- **라스푸틴**: 40세 전후, 키 크고 수척함.
  - 가운데 가르마의 긴 머리, 긴 수염, 꿰뚫어 보는 회색 눈.
  - 검은 농민풍 튜닉, 보라 안감의 차콜 롱코트, 흰 깃.
  - 한 손을 가슴 높이로 들어 축복하듯 펼친다. 손끝에 탁한 회보라 연기(타락의 힘)가 감돈다. 코트 끝이 먹물처럼 풀린다.

## 3차 공통 화풍 문장 (프롬프트 앞부분에 그대로 붙여 쓴다)
```
Character concept art for an anime game, one character, full body from head to shoes, on a plain off-white background. Art style: a refined, richly painted anime illustration in soft digital watercolor and gouache. Faces are anime: smooth simplified planes, large glossy eyes with deep colored irises, layered reflections and a bright catchlight, thin sharp eyelashes, a tiny nose, a small mouth; faces are painted with soft gradient shading and a warm blush, not realistic skin. Hair is drawn as flowing, separate anime strands with soft painted volume and luminous highlights. Painting: delicate thin linework that melts into the paint; soft, slightly blotchy painterly brushwork in the clothes; a muted, desaturated base palette of charcoal, slate and warm grey, lifted by glowing accents. Lighting is cinematic and atmospheric: strong value contrast with deep soft shadows, a warm amber rim light on the hair and shoulders from behind, a faint cool cyan bounce light on the shadow side, a gentle bloom and haze around the brightest edges, and a few tiny glowing particles drifting in the air. Mood: quiet, melancholic, beautiful. Proportions: tall and slender, about eight heads tall, small head, narrow shoulders, long legs, elegant natural posture with a slight contrapposto. No text, no letters, no logo, no frame, no watermark.
```
캐릭터별 전체 프롬프트는 assets/concept/prompts.md에 1~3차 모두 있다.

## 다음에 할 일 (제안)
1. 3차 세 명으로 어두운 배경의 키아트(단체 그림)를 한 장 뽑아 06번 느낌이 사는지 확인한다.
2. 남은 아쉬움을 고친다: 무사시의 짧은 칼 위치, 라스푸틴의 연기.
3. 화풍이 승인되면 나머지 8명의 위인을 같은 화풍 문장으로 만든다.
4. 결과를 사용자에게 보여 주고 승인을 받은 뒤 커밋한다.
