# 코덱스 그림 요청: 새 화풍 상반신 3명

## 먼저 읽을 것
- AGENTS.md
- assets/concept/prompts/style-v2-base.txt (공통 화풍 문장)
- assets/concept/prompts/21-hero-flat-v1.txt (주인공)
- assets/concept/prompts/22-musashi-flat-v1.txt (무사시)
- assets/concept/prompts/23-rasputin-flat-v1.txt (라스푸틴 여성판)

## 목표 (사용자 말 그대로)
"코덱스로 그려 봐"
- 위 세 프롬프트 파일 내용 그대로, 네가 가진 이미지 생성 기능으로 캐릭터 상반신 그림을 한 명당 2장씩, 모두 6장 그린다.
- 세로 3:4 비율(예: 1024x1536 또는 그에 가까운 세로 크기).
- 같은 프롬프트를 나노바나나로 이미 그려 두었고(assets/concept/raw/2x-*-flat-v1_*.png), 이번 그림은 그것과 나란히 비교하려는 것이다. 그 그림을 참고 이미지로 쓰지 않는다.
- 주의: 라스푸틴의 보라 연기는 손끝에서 피어오르는 마법 연기다. 담배나 파이프를 그리지 않는다. 수염 대신 앞으로 내려온 긴 머리 두 갈래가 가슴을 덮게 한다.

## 저장할 곳 (정확히 이 이름으로)
- assets/concept/raw/21-hero-flat-codex_a.png, assets/concept/raw/21-hero-flat-codex_b.png
- assets/concept/raw/22-musashi-flat-codex_a.png, assets/concept/raw/22-musashi-flat-codex_b.png
- assets/concept/raw/23-rasputin-flat-codex_a.png, assets/concept/raw/23-rasputin-flat-codex_b.png

## 고쳐도 되는 범위
- 위 6개 PNG 파일을 새로 만드는 것만.

## 하면 안 되는 일
- 범위 밖 파일 수정 금지 (프롬프트 파일, 다른 그림, 문서 모두)
- design/art-reference/ 안의 그림을 참고 이미지로 쓰지 않는다 (다른 작가의 그림이다)
- 그림에 글자, 로고, 서명, 워터마크를 넣지 않는다
- 커밋·푸시 금지 (커밋은 Claude가 한다)

## 보고 형식
만든 파일 목록과 쓴 이미지 모델 이름을 적고,
맨 마지막 줄에 `결과: 통과` / `결과: 실패` / `결과: 못 돌림` 중 하나와 이유 한 줄.
