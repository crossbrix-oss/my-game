---
name: nano-banana
description: Nano Banana(Gemini 이미지 모델 gemini-3-pro-image)로 캐릭터·스프라이트·몬스터·배경·컨셉 그림을 만든다. "나노바나나", "Nano Banana", "제미나이로 그려", "이미지 생성", "그림 뽑아줘" 요청에 쓴다. 키는 GEMINI_API_KEY 환경변수에 있다.
---

# Nano Banana로 그림 만들기

## 0. 지킬 것
- API 키(`GEMINI_API_KEY`)는 **절대 출력하거나, 파일에 적거나, 커밋하지 않는다.** `echo $GEMINI_API_KEY` 같은 명령도 쓰지 않는다.
- 다른 회사·게임의 공식 그림을 참고 이미지로 넣지 않는다. 프롬프트에 회사·게임·작가 이름도 넣지 않고, 화풍은 말로 풀어 설명한다.
- 참고 이미지는 우리 저장소의 그림(예: `art/reference/`, `art/concept/`)만 쓴다.
- 자동 생성이 끝났다고 그림이 승인된 것은 아니다. 결과는 사용자에게 보여 주고 판단을 받는다.

## 1. 키 확인
```bash
python tools/nano_banana.py --check
```
- `OK ...` 가 나오면 바로 사용할 수 있다.
- "GEMINI_API_KEY 가 없습니다" 가 나오면 사용자에게 아래 등록 방법을 안내한다. 키를 대화창에 붙여 넣게 하지 않는다.
  - **이 컴퓨터(Windows)**: 사용자가 직접 PowerShell 창을 열고 아래 한 줄을 실행한 뒤, 물어보면 키를 붙여 넣는다. 앱을 다시 켜지 않아도 스크립트가 찾아 쓴다.
    ```powershell
    [Environment]::SetEnvironmentVariable('GEMINI_API_KEY', (Read-Host 'Gemini API 키 붙여넣기'), 'User')
    ```
  - **claude.ai 클라우드 세션**: 클라우드 환경 설정의 환경변수에 `GEMINI_API_KEY` 를 넣는다.
  - 키는 https://aistudio.google.com/apikey 에서 만든다.
- `HTTP 404` 가 나오면 모델 이름이 바뀐 것이다. `--model gemini-3-pro-image-preview` 처럼 바꿔 다시 확인한다.

## 2. 그림 만들기
```bash
python tools/nano_banana.py \
  --prompt "..." \
  --ref art/reference/doyun_base.png \
  --ar 16:9 \
  --out art/<폴더>/raw/<이름>_a.png
```
- 프롬프트가 길면 `--prompt-file` 로 파일을 넘긴다.
- `--ref` 는 여러 번 쓸 수 있다(인물 기준 + 화풍 기준 등).
- 비율 `--ar`: `1:1`, `3:4`, `4:3`, `16:9`, `21:9` 등.
- 같은 프롬프트로 2장 이상(`_a`, `_b`) 뽑아 고를 수 있게 한다.
- 원본은 `raw/` 폴더에 두고, 게임용으로 줄이거나 도트로 바꾼 결과는 따로 저장한다.

## 3. 기록
- 쓴 프롬프트는 그 폴더의 `prompts.md` 에 **그대로** 적는다(모델 이름, 참고 이미지 경로 포함).
- 사용자가 정한 것은 `notes/decisions.md` 에 날짜와 사용자 말 그대로 적는다.

## 4. 확인과 보여 주기
- 만든 그림은 직접 열어 보고(Read 도구로 이미지 확인), 이상한 글자·잘림·배경색 문제를 먼저 걸러 낸다.
- 사용자에게는 그림을 직접 보여 준다(파일 보내기, 스크린샷, 아티팩트).
- 커밋은 사용자가 결과를 본 뒤에 한다.
