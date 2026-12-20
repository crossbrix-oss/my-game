# 코덱스 요청: 전투 8차 시안 교차 검수 (Claude가 고친 카드 섞기 포함)

## 먼저 읽을 것
- AGENTS.md
- handoff/2026-12-21-battle-v8-codex.md (8차 요구 사항)
- notes/decisions.md 맨 아래 '2026-12-21 — 카드 섞기'
- wireframes/battle-v8/ 전체

## 목표 (사용자 말 그대로)
"지금 덱들이 너무 몰려서 나오는거 같아서 잘섞여서 나오도록 조정해주고 교차검수 부탁해"

Claude가 카드 섞기를 고쳤다. 이 변경과 8차 시안 전체를 **다른 AI의 눈으로** 검수한다.

### Claude가 바꾼 것
- rules.js: `evenShuffle`(묶음별로 섞고 고른 간격으로 흩기), `deal`(설정에 따라 evenShuffle 또는 shuffle). 덱 만들기, 버린 더미 다시 섞기(rules.js, relics.js), 부정 추가에서 `deal`을 쓴다. 첫 손패 고정은 `C.fixedOpening`이 켜져 있을 때만 한다.
- index.html 설정표: `fixedOpening:false`, `evenShuffle:true`
- dev.js 조절판: '고르게 섞기', '첫 손패 고정' 체크 상자
- checks.cjs: 기존 검사 앞에 `C.fixedOpening=true`, 끝에 재현 검사(500판 중 한 영웅만 나온 첫 손패 25판 미만, deal이 카드 수를 바꾸지 않고 넘겨받은 더미를 비움)

### 이미 돌린 것 (Claude, Node 없음)
- 브라우저에서 시뮬레이션. 두 영웅이 함께 나오지 않는 손패: 고치기 전 44%, 보통 무작위 17%, 고르게 섞기 0.8%. 첫 손패 500판: 고르게 섞기 0판, 보통 무작위 91판. 콘솔 오류 없음.
- checks.cjs, browser.cjs, special.cjs는 Node가 없어 **돌리지 못했다.**

### 중점으로 볼 것
1. 섞기 변경의 버그: 카드가 사라지거나 늘어나는 경우, `작두 타기`·`넋 부르기`·`방울 흔들기` 등 덱과 버린 더미를 다루는 카드와의 충돌, 이름 충돌(전역 변수).
2. browser.cjs, special.cjs가 고정 첫 손패를 전제로 한다면, 페이지에서 `C.fixedOpening=true` 후 `start()`를 하도록 **검사 스크립트만** 고친다.
3. 8차 시안 전체의 버그: 슬로우 QTE 시간 계산, 키 입력(한글 자모, 키 반복, 한/영 조합 중 입력), 부위 게이지 계산과 회복, 신기 계산, 두 필살기, 컷인 뒤 상태 복구, 입력이 막히거나 턴이 멈추는 경우.

## 고쳐도 되는 범위
- wireframes/battle-v8/의 검사 스크립트(checks.cjs, browser.cjs, special.cjs)
- 검수 결과 파일 wireframes/battle-v8/handoff/cross-review-2.md
- 게임 코드(rules.js 등)는 **고치지 말고** 지적만 한다. 고치는 것은 Claude가 한다.

## 하면 안 되는 일
- 범위 밖 파일 수정 금지 (battle-v2~v7, assets, design, data, src, notes, 다른 handoff 파일)
- 커밋·푸시 금지

## 확인과 보고
- `node checks.cjs`, `node browser.cjs`, `node special.cjs`를 돌린다. 크롬 1920×1080, GPU(SwiftShader 금지).
- 지적 사항은 **심각한 것부터** 적는다. 항목마다: 심각도(높음/중간/낮음), 파일:줄, 무엇이 잘못되는지, 재현 방법, 고치는 방법 제안.
- 같은 내용을 wireframes/battle-v8/handoff/cross-review-2.md에 저장한다.
- 맨 마지막 줄은 `결과: 통과` / `결과: 실패` / `결과: 못 돌림` + 이유 한 줄. (높음 지적이 있으면 실패)
