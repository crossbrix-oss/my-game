# 코덱스 요청: 8차 교차 검수 지적 사항 수정 확인과 재현 검사 추가

## 먼저 읽을 것
- AGENTS.md
- wireframes/battle-v8/handoff/cross-review-2.md (지난 검수: 높음 1, 중간 1, 낮음 1)
- handoff/2026-12-21-battle-v8-review-codex.md (지난 요청서)

## 목표 (사용자 말 그대로)
"지금 덱들이 너무 몰려서 나오는거 같아서 잘섞여서 나오도록 조정해주고 교차검수 부탁해"

Claude가 지난 검수의 지적 3건을 고쳤다. 고친 것이 맞는지 확인하고, 높음·중간 건의 **재현 검사**를 검사 스크립트에 넣고, 전체 검사를 다시 돌린다.

### Claude가 고친 것
1. 높음(드래그 중 다시 시작):
   - rules.js: `start()`와 `end()` 처음에 `cancelDrag()`를 부른다(checks.cjs처럼 input.js가 없을 때를 대비해 typeof 확인).
   - input.js `onpointerup`: 끌던 카드 요소가 화면에서 빠졌으면(`el.isConnected` 거짓) 쓰지 않는다. 필살 카드가 아니면 `s.hand[j]===id`이고, 공격 카드면 대상 적이 살아 있을 때만 `play`한다.
2. 중간(한/영 전환): keys.js가 방향 키 code가 아니면서 key나 code가 `C.ignoreKeys`(index.html 설정표, HangulMode·Process 등)에 있으면 무시한다. 방향 code가 있으면 key가 Process여도 방향으로 받는다.
3. 낮음: rules.js의 `evenShuffle`, `deal`을 const로 선언했다.

### Claude가 이미 확인한 것 (브라우저, 1920×1080)
- 숨 고르기를 끄는 중에 start() → 같은 칸이 베기인 손패 → 빈 곳에 놓기: 에너지 3 그대로, 손패 5장 그대로, s.busy·ui.inert 거짓, 오류 없음.
- 난도질 첫 화살표에서 `{code:'HangulMode',key:'Process'}`와 `{key:'HangulMode'}`를 보낸 뒤에도 연쇄가 이어지고, `{code:'KeyW',key:'Process'}`로 2타가 더 이어짐.
- `window.evenShuffle`, `window.deal`이 undefined다.

## 고쳐도 되는 범위
- wireframes/battle-v8/의 검사 스크립트(checks.cjs, browser.cjs, special.cjs)에 재현 검사 추가
- 결과 파일 wireframes/battle-v8/handoff/cross-review-3.md
- 게임 코드는 고치지 말고, 문제가 있으면 지적만 한다.

## 하면 안 되는 일
- 범위 밖 파일 수정 금지, 커밋·푸시 금지

## 확인과 보고
- 재현 검사 2개를 넣는다: (1) 드래그 중 다시 시작 후 놓기 → 에너지·손패 그대로, 잠금 없음, 턴 종료 가능. (2) 연쇄 중 한/영 전환 이벤트 → 연쇄 유지, 이어서 정답 입력 시 다음 타.
- `node checks.cjs`, `node browser.cjs`, `node special.cjs`를 모두 돌린다. 크롬 1920×1080, GPU(SwiftShader 금지).
- 새로 찾은 문제가 있으면 심각한 것부터 적는다(심각도, 파일:줄, 재현, 제안).
- 맨 마지막 줄은 `결과: 통과` / `결과: 실패` / `결과: 못 돌림` + 이유 한 줄.
