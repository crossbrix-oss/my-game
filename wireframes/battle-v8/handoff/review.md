# 전투 8차 검수 · 2026-12-21

[시안 실행](../index.html) · [첫 화면](../screenshots/opening.png) · [조절판](../screenshots/panel.png) · [세부 결정](../decisions.md) · [교차 검수와 수정](cross-review.md)

첫 손패에서 난도질을 적에게 끌어 연쇄를 시작한다. 조절판에서 신기 가득 채우기를 누르면 두 필살기를 선택할 수 있다. 성자의 공격은 조절판에서 의심·갈증·속삭임을 손에 넣고 시험할 수 있다.

| 기능 | 구현 및 확인 결과 | 장면 |
|---|---|---|
| 슬로우와 입력 | 25%부터 가속, 첫 1300ms × 0.85ⁿ, 최소 400ms. 화면의 원이 줄어들며 오답과 지연은 직전 타까지만 적용 | [시작](../screenshots/chain.png) · [진행](../screenshots/ring.png) · [오답](../screenshots/wrong.png) · [지연](../screenshots/late.png) |
| 키 | WASD 물리 키, 방향키, 대소문자, ㅈ·ㅁ·ㄴ·ㅇ 각각 4방향 성공. 조합 중 Space 코드로 완벽 패링 | [한글 키 정보](../screenshots/jamo.png) · [패링](../screenshots/perfect.png) |
| 파괴와 부상 | 금과 별, 점선 팔, 무릎 꿇기·절뚝임, 순간 정지와 파편, 도장·툴팁, 아군 부상과 치료 확인 | [머리](../screenshots/broken0.png) · [팔](../screenshots/broken1.png) · [다리](../screenshots/broken2.png) · [순간](../screenshots/shatter1.png) · [아군](../screenshots/wound1.png) |
| 밸런스 | 나중에 머리 48, 팔·다리 30. 베기 두 번에 팔 6, 적 턴 뒤 3. 파괴 유지와 조절값 즉시 변경, 마지막 보너스 켬·끔 검사 | [조절판](../screenshots/panel.png) |
| 신기 | 완벽 패링·완주·파괴 각각 +2, 3타 중단·거합 지정 명중 각각 +1. 최대 10, 전투 종료와 사용 시 0. 기존 변신 관련 코드와 표시 검색 결과 없음 | [충전](../screenshots/hit.png) · [가득 참](../screenshots/ready.png) |
| 이천일류 · 무념 | 에너지 0에서 사용, 8타 54 피해로 체력 120 → 66. 머리 파괴와 신기 0 확인 | [컷인](../screenshots/cutin.png) · [입력](../screenshots/musashi.png) · [결과](../screenshots/eight.png) |
| 죽지 않는 성자 | 에너지 0에서 손·덱·버린 더미의 부정 각 1장 소멸. 두 적 각각 18 또는 강화 27 피해. 체력 10씩에서 24·23으로 회복. 적 턴에 체력 1 유지 후 불사 해제 | [컷인](../screenshots/saint-cut.png) · [박동](../screenshots/heart.png) · [기본](../screenshots/saint-base.png) · [강화](../screenshots/saint.png) |

## 파일과 검사

- battle-v7의 실행 파일을 battle-v8로 복사했다. index.html, cards.js, rules.js, stage.js, input.js, parts.js, figure.js, parry.js, chain.js, tooltip.js, dev.js를 수정하고 keys.js, breakfx.js, finisher.js, v8.css를 추가했다. aim.js, clash.js, relics.js, stage.css, v7.css는 유지했다. 실행에 필요한 외부 리소스나 그림 파일은 없다.
- 검사용 checks.cjs, browser.cjs를 갱신하고 special.cjs를 추가했다. 기록은 decisions.md와 handoff/에, 실제 화면 50장은 screenshots/에 있다. 커밋과 푸시는 하지 않았다.
- node checks.cjs 통과. 카드 40종의 데이터 형식, 설정 참조, 실행 중 상태 타입, 턴·판정·회복·소멸·신기 검증. 독립 JS 시안이라 TypeScript 정적 타입 검사는 수행하지 않았다.
- node browser.cjs 및 node special.cjs 통과. 설치된 Chrome 1920×1080, ANGLE NVIDIA GeForce RTX 4070 Ti SUPER D3D11. 콘솔 오류와 페이지 예외 0건. 재현을 위해 일부 손패, 체력, 누적량, 방향 순서와 표적을 고정하고 드래그와 키 입력을 보냈다. 기존 무구 6종, 일반 연쇄 카드, 패링과 조준도 확인했다.
- 한글 자모와 조합 중 Space는 브라우저 키 이벤트로 재현했다. Windows 한/영 전환을 직접 조작한 검사는 하지 않았다. 오디오 작동 상태를 확인했으며 소리의 체감, 재미와 최종 난도는 플레이 검토가 필요하다.

결과: 통과 — 데이터·실행 중 타입·자동 검사와 1920×1080 GPU 크롬 검사 2종이 모두 통과했다.
