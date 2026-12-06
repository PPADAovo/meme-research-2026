# 2026 밈 리서치 — 독립 사이트 원본

빠다씨의 기존 사이트를 다른 코딩 도구에서도 수정할 수 있도록 분리한 정적 사이트입니다.
기준: 2026-12-07, 기존 Sites 버전 12.

## 바로 보기

`dist/index.html`을 브라우저에서 열면 됩니다. Node.js나 빌드 과정 없이 작동합니다.
Claude Code에서 이 폴더를 열고 `CLAUDE.md`를 먼저 읽게 하세요.
수정 후 `node search-checks.cjs`로 검색 검사를 실행할 수 있습니다.

## 파일 구조

- `dist/index.html`: 실제 화면과 1~44번 및 48번의 내장 JSON 데이터
- `dist/verified-metrics.js`: 45~47번 데이터와 통계 표시
- `dist/search.js`: 띄어쓰기·단어 순서 검색
- `source/`: 조사 근거. 기존 참고 파일도 보존했습니다.

48번은 `source/december-choice-research.json`과 `dist/index.html`의 `id="data"` JSON 안에 있는 48번을 함께 수정해야 합니다.
45~47번은 `dist/verified-metrics.js`에서 수정합니다.
`source`만 바꾸면 화면에는 반영되지 않습니다.

## GitHub Pages 배포

사용자 소유 GitHub 저장소에 이 폴더의 내용을 올린 다음 Settings → Pages에서 Source를 GitHub Actions로 설정합니다.
포함된 `.github/workflows/pages.yml`은 main 브랜치 변경 시 `dist`만 배포합니다.
저장소 접근과 Pages 사용 가능 여부는 사용자 GitHub 계정에서 확인해야 합니다.
이 패키지 자체는 새 GitHub 저장소를 만들거나 새 주소를 배포한 상태가 아닙니다.

원래 주소: https://meme-research-2026-ppada.lwh7310.chatgpt.site/
기존 ChatGPT Sites 주소는 이 폴더 수정으로 자동 갱신되지 않습니다. 별도 배포된 사이트는 별도 주소를 사용합니다.
인증 토큰과 ChatGPT Sites 전용 저장소 설정은 패키지에 넣지 않았습니다.

## 현재 데이터 범위

48개 키워드. 45번 목록 8개, 46번 9개, 47번 3개, 48번 38개.
플랫폼 전체 표시량은 사이트에 수집된 링크 개수가 아닙니다.
이 표현이 혼동된다는 사용자 피드백이 있으며, 표시 문구 개선은 아직 적용하지 않았습니다.
