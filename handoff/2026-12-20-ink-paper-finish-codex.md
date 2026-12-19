# 코덱스 그림 요청: 먹선 + 거친 종이 질감 마감

## 먼저 읽을 것
- AGENTS.md
- assets/concept/prompts/50-ink-paper-finish.txt (공통 마감 프롬프트)
- 원본 그림 (우리 그림, 이걸 편집한다):
  - 주인공: assets/concept/raw/21-hero-flat-codex_a.png
  - 무사시: assets/concept/raw/22-musashi-flat-v2-dev-codex_a.png
  - 라스푸틴: assets/concept/raw/23-rasputin-flat-codex_b.png

## 목표 (사용자 말 그대로)
"내가 봤을때 그래도 한국적인 느낌이 좀 들어야하니까 동양풍 먹선이 들어가면 좋을거같다. 거기에 그런지한 종이질감 텍스쳐를 군데 군데 넣어도 될거같아. 이것도 코덱스에서 실행해줘."

- 세 원본 그림 각각을 참고(편집 대상) 이미지로 넣고, 마감 프롬프트대로 먹선과 종이 질감만 더한다. 캐릭터 디자인, 얼굴, 색, 구도는 바꾸지 않는다.
- 캐릭터마다 2장:
  - **a안 (은은하게)**: 먹선은 얇고 절제되게, 종이 질감은 두세 군데만 약하게.
  - **b안 (과감하게)**: 먹선을 굵고 힘 있게, 붓이 갈라지는 마른 붓 자국을 더 많이, 종이 질감과 먹 번짐을 더 눈에 띄게.
- 배경은 원본과 같은 단색으로 깨끗하게 둔다 (나중에 누끼를 딴다).
- 세로 3:4.

## 저장할 곳 (정확히 이 이름으로)
- assets/concept/raw/51-hero-ink-codex_a.png, assets/concept/raw/51-hero-ink-codex_b.png
- assets/concept/raw/52-musashi-ink-codex_a.png, assets/concept/raw/52-musashi-ink-codex_b.png
- assets/concept/raw/53-rasputin-ink-codex_a.png, assets/concept/raw/53-rasputin-ink-codex_b.png

## 고쳐도 되는 범위
- 위 6개 PNG 파일을 새로 만드는 것만. 원본 그림은 덮어쓰지 않는다.

## 하면 안 되는 일
- 범위 밖 파일 수정 금지
- design/art-reference/ 안의 그림을 참고 이미지로 쓰지 않는다 (다른 작가의 그림이다)
- 글자, 낙관(도장), 서명, 워터마크 금지
- 커밋·푸시 금지

## 보고 형식
만든 파일, 쓴 이미지 모델, 각 그림에 넣은 참고 이미지를 적고,
맨 마지막 줄에 `결과: 통과` / `결과: 실패` / `결과: 못 돌림` 중 하나와 이유 한 줄.
