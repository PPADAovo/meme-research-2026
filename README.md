# 빠다의 2026 밈 리서치 사이트

소유 저장소: https://github.com/PPADAovo/meme-research-2026
사이트: https://ppadaovo.github.io/meme-research-2026/

## Claude / Codex 작업

이 저장소를 clone하고 CLAUDE.md를 읽으세요. 빌드 없는 HTML/JS 사이트입니다.

- dist/index.html: 화면 및 1~44번, 48번 내장 JSON
- dist/verified-metrics.js: 45~47번 데이터·통계
- dist/search.js: 검색
- source/: 조사 근거
- docs/: GitHub Pages 배포 파일

48번 수정 시 source/december-choice-research.json과 dist/index.html의 id="data" JSON을 함께 갱신하세요. source만 바꾸면 화면에 반영되지 않습니다.

수정 후 실행:

```sh
node search-checks.cjs
node sync-pages.cjs
git add .
git commit -m "Update site"
git push origin HEAD:main
```

GitHub Pages가 main 브랜치 /docs 폴더를 자동 배포합니다. 별도 workflow 권한은 필요하지 않습니다. deployment/pages-workflow-example.yml은 참고용이며 활성화되지 않았습니다.

기존 ChatGPT Sites 주소는 별개이며 자동 갱신되지 않습니다.
48개 키워드 보존. 45번 목록 8개, 46번 9개, 47번 3개, 48번 38개.
플랫폼 전체 표시량과 실제 등록 목록 수는 다릅니다. 이 표시를 명확히 하는 개선은 아직 미적용입니다.
