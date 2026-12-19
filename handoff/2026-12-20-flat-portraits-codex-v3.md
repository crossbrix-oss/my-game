# 코덱스 그림 요청 3차: 큰 머리·큰 눈 비율, 그라데이션 줄이기

## 먼저 읽을 것
- AGENTS.md
- assets/concept/prompts/41-hero-flat-v3.txt (주인공)
- assets/concept/prompts/42-musashi-flat-v3.txt (무사시)
- assets/concept/prompts/43-rasputin-flat-v3.txt (라스푸틴 여성판)

## 목표 (사용자 말 그대로)
"다음에 해볼 방법 너가 해준대로 해보자. 얼굴 비율이랑 몸 비율 그리고 전체적인 분위기 참고로 이미지 2장 첨부해줄게. 참고해봐"

Claude가 제안했던 방법:
1. 그라데이션은 피부·볼 홍조 위주로만 조금. 날카로운 색 조각(플랫 그래픽 느낌)은 남긴다.
2. 눈은 크고 둥글게 뜨고 홍채가 잘 보이게.
3. 얼굴 비율을 확실히: 머리 크게, 턱 짧고 둥글게, 눈 위치 낮게, 어깨 좁고 팔 가늘게.
4. 같은 캐릭터의 a와 b가 서로 다르게 나오게.

- 세 프롬프트 파일 내용 그대로, 이미지 생성 기능으로 한 명당 2장씩 모두 6장 그린다. 허리까지 나오는 반신, 세로 3:4.
- **a안**: 아래 우리 그림을 참고 이미지로 넣되, 옷·소품·색 같은 디자인만 참고하고 얼굴과 몸 비율, 채색은 프롬프트를 따른다.
  - 주인공: assets/concept/raw/21-hero-flat-codex_a.png
  - 무사시: assets/concept/raw/22-musashi-flat-codex_b.png
  - 라스푸틴: assets/concept/raw/23-rasputin-flat-codex_b.png
- **b안**: 참고 이미지 없이 프롬프트만으로 그린다.
- 라스푸틴: 담배·파이프 금지. 연기는 손끝에서 피어오르는 마법 연기.

## 저장할 곳 (정확히 이 이름으로)
- assets/concept/raw/41-hero-flat-v3-codex_a.png, assets/concept/raw/41-hero-flat-v3-codex_b.png
- assets/concept/raw/42-musashi-flat-v3-codex_a.png, assets/concept/raw/42-musashi-flat-v3-codex_b.png
- assets/concept/raw/43-rasputin-flat-v3-codex_a.png, assets/concept/raw/43-rasputin-flat-v3-codex_b.png

## 고쳐도 되는 범위
- 위 6개 PNG 파일을 새로 만드는 것만.

## 하면 안 되는 일
- 범위 밖 파일 수정 금지 (프롬프트 파일, 기존 그림, 문서 모두)
- design/art-reference/ 안의 그림을 참고 이미지로 쓰지 않는다 (다른 작가의 그림이다)
- 그림에 글자, 로고, 서명, 워터마크를 넣지 않는다
- 커밋·푸시 금지 (커밋은 Claude가 한다)

## 보고 형식
만든 파일 목록, 쓴 이미지 모델 이름, 각 그림에 넣은 참고 이미지를 적고,
맨 마지막 줄에 `결과: 통과` / `결과: 실패` / `결과: 못 돌림` 중 하나와 이유 한 줄.
