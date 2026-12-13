# 빠다의 2026 밈 리서치 사이트

소유 저장소: https://github.com/PPADAovo/meme-research-2026
사이트: https://ppadaovo.github.io/meme-research-2026/

## Claude / Codex 작업

이 저장소를 clone하고 CLAUDE.md를 읽으세요. 빌드 없는 HTML/JS 사이트입니다.

- dist/index.html: 화면 및 1~44번, 48번 내장 JSON
- dist/verified-metrics.js: 45~47번 데이터·통계, 46번 확장 수집 목록, 45~47번 유행 시기
- dist/platform-counts.js: 45번 이후 키워드의 플랫폼 표시량(해시태그·음원). 통계 카드와 왼쪽 목록 숫자가 이 값으로 계산됨. 최신화는 이 파일을 고침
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
48개 키워드 보존 + 49번(얼음 녹을 때까지 공부하기, 2026-12-07 추가). 45번 목록 8개, 46번 3,776개(2026-12-07 확장 수집), 47번 3개, 48번 38개.
46번 확장 수집 목록은 dist/verified-metrics.js의 CHIIKAWA_EXPANDED_ADDITIONS, 근거와 원자료는 source/chiikawa-*-2026-12-07.json에 있습니다.
모든 키워드의 유행 시기는 month 값이며 왼쪽 목록과 제목 아래에 표시됩니다.
플랫폼 전체 표시량과 실제 등록 목록 수는 다릅니다. 이 표시를 명확히 하는 개선은 아직 미적용입니다.

49번 얼음 녹을 때까지 공부하기: dist/verified-metrics.js의 ICE_STUDY_POSTS(2026년 게시물만 · 유튜브 53·틱톡 37·인스타그램 6), 근거는 source/ice-study-2026-12-07.json. 인스타그램은 로그인 필요로 미수집.

50번 이삭토스트(2026-12-10 추가): dist/verified-metrics.js의 ISAAC_TOAST_POSTS(2026-11-25 원본 업로드 이후 게시물 · 유튜브 172·틱톡 122·인스타그램 82), 근거는 source/isaac-toast-2026-12-10.json.
51번 1일차 연기 챌린지(2026-12-10 추가, '배우 도전 1일차' 형식): dist/verified-metrics.js의 ACTING_DAY1_POSTS(2026년 6월 이후 · 유튜브 153·틱톡 99·인스타그램 49), 근거는 source/acting-day1-2026-12-10.json.
두 키워드의 틱톡 좋아요·조회수는 원문 페이지 접속 제한으로 대부분 미확인입니다.

2026-12-11: 45~51번 통계를 1~44번과 같은 카드 형식으로 통일. 긴 조사 설명은 '조사 메모'로 접음. 유튜브·틱톡 태그 표시량은 아직 미확인이며 CLAUDE.md의 '자동 최신화' 절차로 채웁니다.

2026-12-11: 52~66번 키워드 15개 추가(게시물 수집 대기). 데이터는 dist/verified-metrics.js 끝의 NEW_KEYWORDS_20261211. 원작·관련 검색어는 dist/platform-counts.js의 KEYWORD_NOTES.
2026-12-11: 67번 '상동호수공원 어디로 가요'(감스트 2017 방송 장면, 2026년 재유행) 추가. 게시물 수집 대기.

2026-12-11: 요청한 윤정아(52)·앙탈(54)·배드(56)·잇츠미(58)·식스세븐(62)은 기존 항목을 유지하고, 68번 체포하겠어·아일릿을 추가. 검색 별칭·유행 시기·출처를 등록했으며 게시물 목록과 플랫폼 전체 수치는 수집 대기.

2026-12-11 추가 조사: 요청한 6개 키워드에 게시물 240개(유튜브 204·인스타그램 36) 등록. 원문 상세 6개는 조회수·좋아요·게시일을 정확히 확인했고, 나머지는 공개 검색·주제 페이지의 반올림 조회수 또는 미확인을 기록했습니다. source/six-challenges-metrics-2026-12-11.json에 근거·제외 항목·접근 제한을 저장했습니다. 플랫폼 표시량, 인스타 주제 표시량, 기사에 기록된 과거 틱톡 수치를 분리해 표시합니다. 전체 목록 수는 화면에서 실제 데이터로 계산합니다.

2026-12-11 SNS 추가 조사: 인스타그램·틱톡 단일 음원 표시량 11건, 해시태그 표시값, 게시물 상세 좋아요·게시일과 음원 페이지 조회수를 갱신했습니다. 수집 범위 및 근거: source/social-live-2026-12-11.json. 단일 음원 사용량과 과거 기사 전체 음원 집계는 구분합니다. 최종 6개 목록: 52번 128개(인스타 16, 틱톡 62) · 54번 116개(인스타 26, 틱톡 71) · 56번 126개(인스타 17, 틱톡 79) · 58번 119개(인스타 17, 틱톡 72) · 62번 118개(인스타 27, 틱톡 65) · 68번 135개(인스타 17, 틱톡 69).

2026-12-13 유튜브 게시물 1095개 추가. source/youtube-2026-12-13.json에 키워드별 근거 수록. 식스세븐 틱톡 2건의 제목 숫자를 좋아요에서 제외.

2026-12-13 인스타그램 원문 및 틱톡 공개 태그에서 본문·연결 음원으로 선별했습니다. 게시일 미확인 건은 2026년 필터에서 제외됩니다. 조회수 미공개 항목은 합계에서 제외했습니다. 536개 추가. source/social-2026-12-13.json
