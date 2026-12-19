# 코덱스 그림 요청: 전투용 픽셀 스프라이트 2차 (나노바나나와 비교 시험)

## 먼저 읽을 것
- AGENTS.md
- 프롬프트 (그대로 쓴다):
  - assets/concept/prompts/81-hero-sprite-v2.txt
  - assets/concept/prompts/82-musashi-sprite-v2.txt
  - assets/concept/prompts/83-rasputin-sprite-v2.txt
- 참고 이미지 (우리 그림):
  - 주인공: assets/concept/final/hero_bust.png
  - 무사시: assets/concept/final/musashi_bust.png, assets/concept/pilot-musashi/musashi_full.png
  - 라스푸틴: assets/concept/final/rasputin_bust.png

## 목표 (사용자 말 그대로)
"전부 7등신으로 해줘. 너가 고쳐야할 점을 정리해줬으니 한번 실행해봐. 코덱스도 테스트해봐"

- 같은 프롬프트를 나노바나나에도 돌리고 있다. 이번 작업은 **두 도구 비교 시험**이다. 프롬프트 내용을 바꾸거나 덧붙이지 말고 그대로 쓴다(비율 지정만 예외).
- 세 캐릭터 모두 **7등신 어른 비율**, 픽셀 아트, 오른쪽(적)을 향한 3/4 자세, 머리부터 발끝까지.
- 무사시: 칼은 딱 두 자루(허리에 찬 짧은 칼, 오른손의 긴 칼). 왼손은 비어 있다. 칼집을 손에 들지 않는다.
- 주인공: 겉옷은 종아리까지 길게.
- 배경은 순수한 흰색(#FFFFFF) 단색. 세로 2:3. 캐릭터마다 1장.

## 저장할 곳 (정확히 이 이름으로)
- assets/concept/sprite/raw/81-hero-sprite-v2-codex.png
- assets/concept/sprite/raw/82-musashi-sprite-v2-codex.png
- assets/concept/sprite/raw/83-rasputin-sprite-v2-codex.png

## 고쳐도 되는 범위
- 위 3개 PNG 파일을 새로 만드는 것만.

## 하면 안 되는 일
- 범위 밖 파일 수정 금지
- design/art-reference/ 안의 그림을 참고 이미지로 쓰지 않는다 (다른 작가의 그림이다)
- 글자, 로고, 서명, 워터마크 금지
- 커밋·푸시 금지

## 보고 형식
만든 파일, 쓴 이미지 모델, 넣은 참고 이미지를 적고,
맨 마지막 줄에 `결과: 통과` / `결과: 실패` / `결과: 못 돌림` 중 하나와 이유 한 줄.
