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

## 이미지 · 영상

`assets/` 에 기존 사이트의 이미지와 영상이 들어 있습니다. 다시 받아야 할 때는 한국 내 PC에서 `./scripts/fetch-assets.ps1` (Windows) 또는 `./scripts/fetch-assets.sh` 를 실행하세요.
기존 서버가 해외 접속을 막고 있어 GitHub Actions에서는 받아지지 않습니다. 파일 목록은 `scripts/assets.txt` 에 있습니다.

## 내용 수정

- 문구: `index.html` 을 직접 수정합니다.
- PRODUCT 5개 항목: `js/main.js` 맨 위의 `products` 목록을 수정합니다.
- 전화번호: SUPPORT의 `TEL` 은 `index.html` 에서 수정합니다 (표시 번호와 `tel:` 링크 두 곳). 푸터의 `대표번호` 는 원본 사이트에 비어 있어 그대로 비워 두었습니다.

## 상담신청 폼

정적 사이트라서 **신청하기**를 누르면 입력한 내용이 담긴 메일 작성 창이 열립니다 (받는 사람: gridax25@gridax.co.kr).
메일 앱 없이 바로 접수되게 하려면 Formspree 같은 폼 서비스를 연결하고 `js/main.js` 의 폼 처리 부분만 바꾸면 됩니다.

## GitHub Pages로 공개하기

저장소 **Settings → Pages → Branch: `main` / `(root)`** 를 선택하면 `https://<계정>.github.io/<저장소>/` 주소로 공개됩니다.
