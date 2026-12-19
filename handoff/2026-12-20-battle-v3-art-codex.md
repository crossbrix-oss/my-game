# 코덱스 요청: 전투 화면 3차 시안 — 픽셀 스프라이트에 어울리는 배경과 UI

## 먼저 읽을 것
- AGENTS.md (특히 UI 규칙, 페르소나 시리즈 대표 모습 금지)
- design/기획-요약.md (전투 규칙, 무당 스킬, 영웅 표)
- wireframes/battle-v2/index.html, wireframes/battle-v2/decisions.md, wireframes/battle-v2/screenshots/01.png (지금 전투 시안. 배치와 동작의 기준)
- 전투 스프라이트 (확정, 배경 투명 픽셀 아트, 모두 오른쪽을 봄): assets/concept/sprite/battle/v2/
  - hero_idle/bell/talisman/hit, musashi_idle/attack/parry/hit, rasputin_idle/heal/corrupt/hit
  - 모음: assets/concept/sprite/battle_v2_sheet.png

## 목표 (사용자 말 그대로)
"좋아 그럼 UI랑 배경등을 어울리게 초안 만들어서 테스트한번 해볼수 있을까? 코덱스에서 작업해서 한번 넘겨봐줘"

픽셀 스프라이트와 한 화면에서 어울리는 **배경과 UI 초안**을 만들고, 실제로 해 볼 수 있는 전투 시안(1920×1080)에 넣는다.

### 1) 그림 (image_gen, 모두 png)
- `wireframes/battle-v3/art/bg_night_alley.png` — 전투 배경, 가로 16:9. 새벽이 오기 전 한밤의 오래된 한국 동네 골목(낮은 기와·슬래브 지붕, 전봇대와 전깃줄, 가로등, 담벼락, 멀리 아파트 불빛 몇 개). 픽셀 아트로 스프라이트와 같은 픽셀 크기감, 깊은 남색·보라 계열, 달빛. 캐릭터가 서는 아래쪽 1/3은 평평한 바닥이고 그림이 복잡하지 않게(캐릭터가 잘 보이게). 사람·글자 없음.
- `wireframes/battle-v3/art/enemy_wongwi.png` — 임시 적 원귀 「나중에」, 배경 투명, 왼쪽(영웅 쪽)을 봄. 미룬 일이 한이 된 원귀: 쌓인 종이·달력이 엉켜 사람 형상이 된 검은 그림자, 흰 눈. 픽셀 아트, 스프라이트와 같은 화풍. 키는 영웅보다 1.3배 정도.
- UI 장식이 필요하면 `wireframes/battle-v3/art/` 에 만든다 (카드 틀, 체력 칸 틀 등). 단 글자는 그림에 넣지 말고 HTML 글자로 둔다.

### 2) 시안 `wireframes/battle-v3/index.html`
- battle-v2를 **복사해서** 시작한다. 전투 규칙·동작·판정은 바꾸지 않는다. 바뀌는 건 겉모습뿐.
- 도형 실루엣을 스프라이트로 바꾼다: 무당 자리 = hero, 첫 영웅 = musashi, 둘째 = rasputin, 적 = 원귀. (설정 변경: 환생자가 아니라 영혼이 싸운다. 이름표는 "미야모토 무사시", "라스푸틴"으로. 체력 등 수치는 v2 그대로)
- 동작에 맞춰 그림을 잠깐 바꾼다: 공격 카드 → musashi_attack, 패링 판정 → musashi_parry, 회복 → rasputin_heal, 타락/부정 관련 → rasputin_corrupt, 맞을 때 → *_hit, 방울/무당 스킬 → hero_bell / hero_talisman. 0.3~0.5초 뒤 idle로 돌아온다. 살짝 앞으로 튀어나가거나 흔들리는 움직임을 CSS로 더한다.
- 픽셀 그림은 확대할 때 흐려지지 않게 `image-rendering: pixelated`, 정수 배율(2배 등)로 그린다. 발 위치를 한 줄에 맞춘다.
- UI 색과 모양을 픽셀 화면에 맞게 바꾼다: 각진 픽셀 테두리, 남색·먹색 바탕에 한지 같은 미색과 무당 오방색(파랑·빨강·노랑·흰색·검정)을 포인트로. 글꼴은 읽기 쉬운 것(필요하면 픽셀 느낌 제목 글꼴은 웹폰트 없이 CSS로 흉내만).
- 페르소나 시리즈 대표 모습 금지: 빨강·검정 위주 UI, 타로, 가면 연출을 쓰지 않는다.
- 외부 인터넷 파일(웹폰트, CDN)을 쓰지 않는다. 그림은 상대 경로로.
- `wireframes/battle-v3/decisions.md` 에 임시로 정한 내용을 짧게 적는다.

## 고쳐도 되는 범위
- wireframes/battle-v3/ 폴더 안만 새로 만든다.

## 하면 안 되는 일
- wireframes/battle-v2/, assets/, design/ 등 범위 밖 파일 수정 금지
- design/art-reference/ 안의 그림을 참고 이미지로 쓰지 않는다 (다른 작가의 그림)
- 다른 게임·회사·작가 이름을 프롬프트에 넣지 않는다
- 커밋·푸시 금지

## 보고 형식
만든 파일, 쓴 이미지 모델과 넣은 참고 이미지, 스프라이트가 바뀌는 동작 목록, 확인한 방법(가능하면 브라우저로 열어 오류 없음 확인), 남은 문제를 적는다.
맨 마지막 줄에 `결과: 통과` / `결과: 실패` / `결과: 못 돌림` 중 하나와 이유 한 줄.
