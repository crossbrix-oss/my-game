---
name: new-computer-setup
description: 새 컴퓨터(Windows)에서 게임 개발 환경을 처음 세팅하거나 점검한다. "초기 세팅", "새 컴퓨터 세팅", "환경 세팅", "세팅 확인해 줘" 요청에 쓴다. Git·Python 설치, my-game 내려받기, 규칙 파일 맞추기, Codex·나노바나나 연결 확인까지 한다.
---

# 새 컴퓨터 초기 세팅 (Windows)

- 이미 된 것은 건너뛰고 빠진 것만 한다. 결과는 쉬운 말로 보고한다.
- API 키, 비밀번호, 로그인은 Claude가 입력하지 않는다. 사용자가 직접 하도록 안내한다.
- 프로젝트 위치: `%USERPROFILE%\Documents\my-game` (아래에서 `<위치>`)

## 0. 지금 상태 보기
설치 직후에도 명령을 찾을 수 있게 PowerShell에서 경로부터 새로 읽는다.
```powershell
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
git --version; python --version
```
- python이 `WindowsApps\python.exe`(바로가기)만 있고 버전이 안 나오면 설치되지 않은 것이다.

## 1. Git, Python 설치 (없을 때만)
```powershell
winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements --disable-interactivity
winget install --id Python.Python.3.13 -e --source winget --scope user --accept-package-agreements --accept-source-agreements --disable-interactivity
```
- Git 설치 중 관리자 권한 창이 뜨면 사용자가 승인한다.
- 설치 뒤 0번의 경로 새로 읽기 줄을 다시 실행하고 버전을 확인한다.

## 2. my-game 내려받기
- `<위치>`가 이미 있으면 `git -C <위치> pull`
- 없으면 `git clone https://github.com/crossbrix-oss/my-game.git <위치>`

## 3. 규칙과 스킬 맞추기 (GitHub가 기준)
- `<위치>\AGENTS.md`를 `%USERPROFILE%\.claude\CLAUDE.md`로 복사한다. 그러면 이 컴퓨터의 모든 Claude 세션이 게임 규칙을 자동으로 읽는다.
  - 기존 CLAUDE.md가 있고 내용이 다르면 차이를 보여 주고 물어본 뒤 바꾼다.
- 이 스킬 폴더(`<위치>\.claude\skills\new-computer-setup`)를 `%USERPROFILE%\.claude\skills\new-computer-setup`으로 복사한다. 그러면 프로젝트 밖 세션에서도 이 스킬을 부를 수 있다.

## 4. Codex 확인
- `codex` 명령이 없으면 Codex 데스크톱 앱에 딸린 `%USERPROFILE%\.codex\.sandbox-bin\codex.exe`를 쓴다.
- `<codex> login status`가 `Logged in`이면 된 것이다.
  - 로그인이 안 되어 있으면 사용자에게 `codex login --device-auth`를 직접 실행하게 한다.
  - 둘 다 없으면 Codex 데스크톱 앱 설치를 안내한다.

## 5. 나노바나나(Gemini 이미지) 확인
```powershell
python <위치>\tools\nano_banana.py --check
```
- `OK ... Nano Banana Pro`가 나오면 된 것이다.
- "GEMINI_API_KEY 가 없습니다"가 나오면 `.claude/skills/nano-banana/SKILL.md` 1번의 등록 방법을 안내한다. 키를 대화창에 받지 않는다.

## 6. Git 저장 준비 (처음 저장하기 전에 한 번)
- `git -C <위치> config user.name`이 비어 있으면 저장 기록에 남길 이름과 이메일을 사용자에게 물어서 설정한다.
- push할 때 GitHub 로그인 창이 뜨면 사용자가 직접 로그인한다.
- Git으로 push할 수 없으면 GitHub 웹 편집기로 저장하고, 끝나면 `git -C <위치> pull`로 맞춘다.

## 7. 보고
항목별로 "준비됨 / 사용자가 할 일"을 짧게 정리해서 보여 준다: Git, Python, my-game, 규칙 파일, Codex, 나노바나나, Git 저장 준비.
