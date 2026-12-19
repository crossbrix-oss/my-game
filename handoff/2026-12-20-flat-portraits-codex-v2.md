# 코덱스 그림 요청 2차: 눈 묘사 + 살짝 어린 인상 실험

## 먼저 읽을 것
- AGENTS.md
- assets/concept/prompts/31-hero-flat-v2.txt (주인공)
- assets/concept/prompts/32-musashi-flat-v2.txt (무사시)
- assets/concept/prompts/33-rasputin-flat-v2.txt (라스푸틴 여성판)
- 디자인 기준 그림 (우리가 만든 그림, 참고 이미지로 써도 됨):
  - 주인공: assets/concept/raw/21-hero-flat-codex_a.png
  - 무사시: assets/concept/raw/22-musashi-flat-codex_b.png
  - 라스푸틴: assets/concept/raw/23-rasputin-flat-codex_b.png

## 목표 (사용자 말 그대로)
"코덱스로 하자.  주인공 A, 라스푸틴 B가 맘에드네. 그 이유는 적절한 그라데이션을 사용한 점이 맘에 들어. 무사시는 그런점이 안보여서 좀 아쉬운거 같아. 다시 뽑아야할거같아.
그리고 이 화풍에다가 좀 더 추가해서 실험해보고 싶은게 있는데 일단 눈알 디자인은 좀 더 깊고 자세한 묘사가 이루어지면 좋겠어. 홍채와 안광등이 잘표현되는게 좋지 않을까? ... 그리고 캐릭터들이 살짝 어려보이게끔 하는게 좋을거같아. 약간 미세한 sd풍이 느껴지면 좋을것 같거든."

- 세 프롬프트 파일 내용 그대로, 이미지 생성 기능으로 한 명당 2장씩 모두 6장 그린다.
- 각 캐릭터는 위 디자인 기준 그림을 참고 이미지로 넣어 머리 모양·옷·소품·색을 유지하고, 바꾸는 것은 세 가지다:
  1. 부드럽고 적절한 그라데이션 (피부, 머리, 옷, 볼 홍조)
  2. 깊고 자세한 눈 (홍채 위아래 그라데이션, 테두리, 동공, 큰 안광 + 작은 보조 안광)
  3. 살짝 어려 보이는 얼굴과 아주 약한 SD 비율 (머리 조금 크게, 얼굴 둥글게, 턱 작게). 아기 같거나 완전한 SD는 아니다.
- 세로 3:4 비율.
- 라스푸틴: 담배·파이프 금지. 연기는 손끝에서 피어오르는 마법 연기.

## 저장할 곳 (정확히 이 이름으로)
- assets/concept/raw/31-hero-flat-v2-codex_a.png, assets/concept/raw/31-hero-flat-v2-codex_b.png
- assets/concept/raw/32-musashi-flat-v2-codex_a.png, assets/concept/raw/32-musashi-flat-v2-codex_b.png
- assets/concept/raw/33-rasputin-flat-v2-codex_a.png, assets/concept/raw/33-rasputin-flat-v2-codex_b.png

## 고쳐도 되는 범위
- 위 6개 PNG 파일을 새로 만드는 것만.

## 하면 안 되는 일
- 범위 밖 파일 수정 금지 (프롬프트 파일, 기존 그림, 문서 모두)
- design/art-reference/ 안의 그림을 참고 이미지로 쓰지 않는다 (다른 작가의 그림이다)
- 그림에 글자, 로고, 서명, 워터마크를 넣지 않는다
- 커밋·푸시 금지 (커밋은 Claude가 한다)

## 보고 형식
만든 파일 목록, 쓴 이미지 모델 이름, 참고 이미지로 넣은 파일을 적고,
맨 마지막 줄에 `결과: 통과` / `결과: 실패` / `결과: 못 돌림` 중 하나와 이유 한 줄.
