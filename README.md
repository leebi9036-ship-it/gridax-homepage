# 주식회사 그리드에이엑스 홈페이지

기존 홈페이지(http://www.gridax.co.kr/)를 순수 HTML · CSS · JavaScript로 다시 만든 정적 웹사이트입니다.
빌드 과정 없이 파일을 그대로 웹 서버나 GitHub Pages에 올리면 됩니다. 모바일 화면에도 맞춰집니다.

## 구성

| 파일 | 내용 |
| --- | --- |
| `index.html` | 전체 페이지 (메인 · 회사 목표 · PRODUCT · PARTNER · SUPPORT · 푸터) |
| `css/style.css` | 디자인 (원본과 같은 색상 `#4771d1`, Pretendard 글꼴) |
| `js/main.js` | 메뉴 이동, 모바일 메뉴, PRODUCT 탭, 이미지 확대, 상담신청 폼 |
| `assets/` | 로고 · 제품 이미지 · 파트너 로고 · 약도 · 메인 배경 영상 |

## 이미지 · 영상 가져오기

이미지와 영상은 기존 사이트에서 내려받아 `assets/` 에 넣습니다. 아래 중 하나로 실행하세요.

- **GitHub에서**: 저장소의 **Actions** 탭 → *Fetch assets from gridax.co.kr* → **Run workflow**
- **Windows PC에서**: PowerShell에서 `./scripts/fetch-assets.ps1`
- **Mac / Linux에서**: `./scripts/fetch-assets.sh`

파일 목록과 저장 위치는 `scripts/assets.txt` 에 있습니다.

## 내용 수정

- 문구: `index.html` 을 직접 수정합니다.
- PRODUCT 5개 항목: `js/main.js` 맨 위의 `products` 목록을 수정합니다.
- 대표번호(TEL): 원본 사이트에 비어 있어 그대로 비워 두었습니다. `index.html` 에서 `TEL`, `대표번호` 부분에 넣으면 됩니다.

## 상담신청 폼

정적 사이트라서 **신청하기**를 누르면 입력한 내용이 담긴 메일 작성 창이 열립니다 (받는 사람: gridax25@gridax.co.kr).
메일 앱 없이 바로 접수되게 하려면 Formspree 같은 폼 서비스를 연결하고 `js/main.js` 의 폼 처리 부분만 바꾸면 됩니다.

## GitHub Pages로 공개하기

저장소 **Settings → Pages → Branch: `main` / `(root)`** 를 선택하면 `https://<계정>.github.io/<저장소>/` 주소로 공개됩니다.
