// 45번 이후 키워드의 플랫폼 표시량(해시태그·음원 사용 게시물 수).
// 화면의 통계 카드와 왼쪽 목록 숫자는 이 파일 값으로 계산합니다. 최신화할 때는 이 파일만 고치면 됩니다.
// - posts: 플랫폼 화면에 표시된 게시물 수(반올림 표시값은 그대로 숫자로). 미확인은 항목을 넣지 않습니다(0 아님).
// - label: "100 미만"처럼 숫자로 못 적는 표시. 합계에는 넣지 않습니다.
// - views: 틱톡 해시태그 누적 조회수(확인된 경우만).
// - loose: 밈과 무관한 게시물이 많이 섞이는 넓은 태그. 칩에는 보이지만 합계에서 뺍니다.
// - checked: 그 값을 확인한 날짜.
const PLATFORM_COUNTS = {
  updated: '2026-12-11',
  memes: {
    45: {
      tags: ['한정선', '한정선찹쌀떡', '한정선요거트찹쌀떡'], loose: [],
      // 유튜브 #한정선은 동명이인(가수) 영상이 섞여 합계에서 뺍니다.
      looseBy: {YouTube: ['한정선']},
      tag_counts: {
        YouTube: {'한정선': {posts: 5600, checked: '2026-12-11'}, '한정선찹쌀떡': {posts: 451, checked: '2026-12-11'}, '한정선요거트찹쌀떡': {posts: 150, checked: '2026-12-11'}},
        Instagram: {'한정선': {posts: 28000, checked: '2026-12-07'}, '한정선찹쌀떡': {posts: 1000, checked: '2026-12-07'}}
      },
      sound_counts: {}
    },
    46: {
      tags: ['치이카와', '먼작귀', 'chiikawa'], loose: [],
      // 유튜브 #chiikawa는 해외 게시물이 대부분이라 합계에서 뺍니다.
      looseBy: {YouTube: ['chiikawa']},
      tag_counts: {
        YouTube: {'치이카와': {posts: 58000, checked: '2026-12-11'}, '먼작귀': {posts: 38000, checked: '2026-12-11'}, 'chiikawa': {posts: 110000, checked: '2026-12-11'}},
        Instagram: {'치이카와': {posts: 254000, checked: '2026-12-07'}, '먼작귀': {posts: 148000, checked: '2026-12-07'}}
      },
      sound_counts: {}
    },
    47: {
      tags: ['리듬세상', '리듬천국'], loose: [],
      tag_counts: {
        YouTube: {'리듬세상': {posts: 1700, checked: '2026-12-11'}, '리듬천국': {posts: 1600, checked: '2026-12-11'}},
        Instagram: {'리듬세상': {posts: 1000, checked: '2026-12-07'}, '리듬천국': {posts: 500, checked: '2026-12-07'}}
      },
      sound_counts: {Instagram: {'zero__zoo 오리지널 오디오': 2}}
    },
    48: {
      tags: ['이런선택을해버려', '이런선택', '이런선택을', '예능의기원'], loose: [],
      tag_counts: {
        Instagram: {
          '이런선택을해버려': {posts: null, label: '100 미만', checked: '2026-12-07'},
          '이런선택': {posts: null, label: '100 미만', checked: '2026-12-07'},
          '이런선택을': {posts: null, label: '100 미만', checked: '2026-12-07'}
        }
      },
      sound_counts: {}
    },
    49: {tags: ['얼음공부법', '얼음공부', '얼음녹을때까지공부', '얼음녹을때까지', '얼음공부챌린지', '얼음녹을때까지공부하기'], loose: [], tag_counts: {}, sound_counts: {}},
    50: {tags: ['이삭토스트', '이순채'], loose: ['이삭토스트'], tag_counts: {}, sound_counts: {}},
    51: {tags: ['배우도전1일차', '연기도전1일차', '배우도전', '배우도전2일차', '연기챌린지', '배우챌린지'], loose: ['배우도전', '연기챌린지', '배우챌린지'], tag_counts: {}, sound_counts: {}}
  }
};

// 표시량을 각 키워드에 넣고 합계를 계산합니다. 1~44번(기존 합계가 있는 키워드)은 건드리지 않습니다.
function applyPlatformCounts(memes) {
  const viaTag = p => (p.via || []).some(v => v.startsWith('#') || v.startsWith('♪') || /해시태그 페이지|인스타 검색 #/.test(v));
  for (const m of memes) {
    const pc = PLATFORM_COUNTS.memes[m.rank];
    if (!pc) continue;
    m.tags = pc.tags; m.loose = pc.loose || []; m.looseBy = pc.looseBy || {};
    m.tag_counts = {}; m.sound_counts = {}; m.totals = {};
    for (const k of ['YouTube', 'Instagram', 'TikTok']) {
      const tc = (pc.tag_counts || {})[k] || {}, sc = (pc.sound_counts || {})[k] || {};
      m.tag_counts[k] = tc; m.sound_counts[k] = sc;
      const lb = ((pc.looseBy || {})[k]) || [];
      const counted = Object.entries(tc).filter(([t, v]) => v.posts != null && !m.loose.includes(t) && !lb.includes(t));
      const tags = counted.reduce((s, [, v]) => s + v.posts, 0);
      const sounds = Object.values(sc).reduce((s, n) => s + (n || 0), 0);
      const listed = m.posts.filter(p => p.platform === k);
      const known = Object.keys(tc).length > 0 || Object.keys(sc).length > 0;
      // 표시량을 확인한 플랫폼은 태그·음원으로 찾은 게시물을 다시 더하지 않습니다.
      const extra = known ? listed.filter(p => !viaTag(p)).length : listed.length;
      const single = Math.max(0, ...counted.map(([, v]) => v.posts), ...Object.values(sc));
      m.totals[k] = {
        tags, sounds, extra, sum: tags + sounds + extra, floor: Math.max(single, extra),
        tag_views: Object.values(tc).reduce((s, v) => s + (v.views || 0), 0),
        listed: listed.length, unknown: !known
      };
    }
    m.countsUpdated = PLATFORM_COUNTS.updated;
  }
}
