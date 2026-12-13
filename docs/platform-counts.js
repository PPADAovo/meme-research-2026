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
    // 유튜브 #이삭토스트는 밈 이전의 일반 메뉴 영상이 섞여 합계에서 뺍니다.
    50: {tags: ['이삭토스트', '이순채'], loose: ['이삭토스트'], tag_counts: {YouTube: {'이삭토스트': {posts: 3700, checked: '2026-12-11'}, '이순채': {posts: 667, checked: '2026-12-11'}}}, sound_counts: {}},
    51: {tags: ['배우도전1일차', '연기도전1일차', '배우도전', '배우도전2일차', '연기챌린지', '배우챌린지'], loose: ['배우도전', '연기챌린지', '배우챌린지'], tag_counts: {}, sound_counts: {}},
    // 52번 이후: 2026-12-11 유튜브 해시태그 페이지 표시값. 인스타그램·틱톡은 미확인.
    52: {tags: ['윤정아챌린지'], loose: [], tag_counts: {YouTube: {'윤정아챌린지': {posts: 140, checked: '2026-12-11'}}}, sound_counts: {}},
    53: {tags: ['버터떡', '상하이버터떡'], loose: [], tag_counts: {YouTube: {'버터떡': {posts: 7100, checked: '2026-12-11'}}}, sound_counts: {}},
    54: {tags: ['앙탈챌린지'], loose: [], tag_counts: {YouTube: {'앙탈챌린지': {posts: 5000, checked: '2026-12-11'}}}, sound_counts: {}},
    55: {tags: ['캐치캐치'], loose: [], tag_counts: {YouTube: {'캐치캐치': {posts: 21000, checked: '2026-12-11'}}}, sound_counts: {}},
    57: {tags: ['레드레드', 'redred'], loose: [], tag_counts: {YouTube: {'레드레드': {posts: 2700, checked: '2026-12-11'}, 'redred': {posts: 43000, checked: '2026-12-11'}}}, sound_counts: {}},
    58: {tags: ['잇츠미'], loose: [], tag_counts: {YouTube: {'잇츠미': {posts: 6000, checked: '2026-12-11'}}}, sound_counts: {}},
    62: {tags: ['식스세븐'], loose: [], tag_counts: {YouTube: {'식스세븐': {posts: 827, checked: '2026-12-11'}}}, sound_counts: {}},
    65: {tags: ['라우럴'], loose: [], tag_counts: {YouTube: {'라우럴': {posts: 265, checked: '2026-12-11'}}}, sound_counts: {}},
    // 67번: #상동호수공원은 공원 산책·행사 게시물, #감스트는 다른 방송 게시물이 섞여 합계에서 뺍니다.
    67: {tags: ['상동호수공원', '감스트밈', '상동호수공원어디로가요', '감스트'], loose: ['상동호수공원', '감스트'], tag_counts: {YouTube: {'상동호수공원': {posts: 1000, checked: '2026-12-11'}, '감스트': {posts: 19000, checked: '2026-12-11'}}}, sound_counts: {}}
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
      const known = (m.expandedMetrics ? counted.length > 0 : Object.keys(tc).length > 0) || Object.keys(sc).length > 0;
      // 표시량을 확인한 플랫폼은 태그·음원으로 찾은 게시물을 다시 더하지 않습니다.
      const extra = known ? (m.expandedMetrics ? 0 : listed.filter(p => !viaTag(p)).length) : listed.length;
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

// 키워드별 원작·관련 검색어(2026-12-11부터). 출처에서 확인한 것만 적습니다.
// origin: 원작 한 줄 설명, sources: 근거 주소, keywords: 왼쪽 밈 찾기와 조사에 함께 쓸 검색어.
const KEYWORD_NOTES = {
  checked: '2026-12-11',
  memes: {
    2: {origin: "2025년 말 안성재 셰프 유튜브 채널 영상에서 '두딱강' 별명과 함께 퍼짐. 디저트 자체를 처음 만든 곳은 출처에 나오지 않음.", sources: ['https://www.memenews.kr/memes/124'], keywords: ['두딱강', '두케팅', '정통 두쫀쿠', '안성재 두쫀쿠', '딸의 레시피']},
    8: {origin: "김동현 유튜브 채널 '매미킴'의 UFC 선수 전지훈련 영상 멘트. 2026년 1월 멘트 모음 영상이 올라오며 퍼짐.", sources: ['https://www.memenews.kr/memes/112'], keywords: ['매미킴', '대화가 된다', '굿 파트너', '스트롱 스트롱', '자기 전에 생각날 거야']},
    9: {origin: "유튜브 채널 ODG의 2020년 3월 영상 '엄마아빠의 과거 사진을 본 아이들'에서 아이가 한 말. 2025년 5월 무렵 다시 퍼짐.", sources: ['https://www.memenews.kr/memes/101'], keywords: ['ODG', '엄마아빠의 과거 사진을 본 아이들', '그냥 시민']},
    10: {origin: "2026년 2월 초 유튜브 AIMERS 채널 쇼츠에서 시작. 노래는 카더가든 '나무'(2019).", sources: ['https://www.memenews.kr/memes/111'], keywords: ['AIMERS', '카더가든 나무']},
    15: {origin: '처음 쓴 사람은 출처에 나오지 않음. 욕설을 순하게 바꾼 감탄사로 X에서 퍼짐.', sources: ['https://www.memenews.kr/memes/17'], keywords: ['싸갈', '사갈', '싸르']},
    25: {origin: "리센느 원이의 유튜브 채널 '안녕하세요원이입니다잘부탁드립니다' 영상에서 일본인 멤버 미나미가 한 말. 리센느는 2026년 5월 거제시 홍보대사로 위촉.", sources: ['https://www.memenews.kr/memes/118'], keywords: ['리센느', '원이', '미나미', '거제시 홍보대사']},
    26: {origin: '처음 쓴 사람은 출처에 나오지 않음. 좋은 일이 생겼을 때 문장 끝에 붙이는 감탄사.', sources: ['https://www.memenews.kr/memes/139'], keywords: ['야르송', '야르야르 야르르', '싸르', '야르 후드티']},
    27: {origin: "코르티스(CORTIS)의 곡 'YOUNGCREATORCREW'(앨범 GREENGREEN, 2026-05-04 발매)에서 나온 말. 늙크크 말투는 2026년 9월 X 게시물 '내가 생각하는 늙크크 말투'가 퍼지며 불리기 시작.", sources: ['https://luckyvicky.moamoang.co.kr/trends/young-creator-crew/', 'https://www.memenews.kr/memes/20'], keywords: ['코르티스', 'CORTIS', 'YOUNGCREATORCREW', '올크크', '늙크크 말투', '늙크크 판별법', '안 봐도 비디오다', '지방방송 꺼라']},
    28: {origin: "함께 쓰인 음원 '쉐이칸샹'은 중국어 谁敢想(누가 감히 상상이나 했겠어)의 발음. 도우인 애니메이션 시리즈 삽입곡 후렴구이며 2025년 7월 국내 틱톡·릴스로 퍼짐.", sources: ['https://www.memenews.kr/memes/110'], keywords: ['谁敢想', '누가 감히 상상이나 했겠어', '부승샹', '무승샹']},
    29: {origin: '유튜버 팔리아치가 2026-06-08 올린 쇼츠 〈공주님의 안전귀가를 위해〉의 대사.', sources: ['https://www.memenews.kr/memes/119'], keywords: ['팔리아치', '공주님의 안전귀가를 위해', '폐쇄병동에서 누가 돌아왔게']},
    34: {origin: "권루트(KeonRoot) 채널의 쇼츠 '라이벌 춤 현실 VS 게임 #2'(2026-04-25). 로블록스 라이벌 게임의 감정표현 동작이며 영어 Take the L에서 온 말.", sources: ['https://luckyvicky.moamoang.co.kr/trends/l-eul-gajyeoga/', 'https://www.memenews.kr/memes/14'], keywords: ['권루트', 'KeonRoot', 'Take the L', '로블록스 라이벌', 'L을 가져가 설명회']},
    42: {origin: "게임 인사 GG를 바꿔 말한 표현. 저라뎃(JUSTLIKETHAT) 채널의 유래 편집 영상(2026-02-03)이 있으나 처음 말한 날짜는 미확인. 2026년 여름 커뮤니티의 '개짜치는 한남 말투 top3'(예?·엄·아뇨아뇨아뇨) 글과 8월 인스타 릴스 모음집을 거쳐, 줴줴이야·티원·요이까지 묶어 따라 하는 '한남말투' 말투 놀이로 퍼짐. 왜요쌤의 곡 '줴줴이야'는 2026-11-30 발매.", sources: ['https://luckyvicky.moamoang.co.kr/trends/jwe-jwe-iya-meaning/', 'https://www.memenews.kr/memes/16', 'https://www.kmeme.co.kr/meme/%ED%95%9C%EB%82%A8-%EB%A7%90%ED%88%AC'], keywords: ['한남말투', '한남 말투', '개짜치는 한남 말투', '한남 릴스', '예?', '엄', '아뇨아뇨아뇨', '요이', '요오이', '티원', '티~원', '닌 나가라', '追追呀', '저라뎃', 'JUSTLIKETHAT', '왜요쌤', '원더재빈', 'ㅈㅈㅇㅇ']},
    43: {origin: "머무르(MEOMURU)의 싱글 '꿈꾸던 어른이 되었나요?'(2026-06-23 발매). 보컬은 Suno로 생성했다고 앨범 소개에 밝힘. 2026-11-29 인기가요 1위.", sources: ['https://luckyvicky.moamoang.co.kr/trends/meomuru-dreamed-of-adult/'], keywords: ['Suno', 'AI 보컬', '머무르 인기가요', '인기가요 1위']},
    50: {origin: "유튜브 채널 '이순채'의 2026-11-25 영상 '이삭토스트 1인칭 알바생 시점'.", sources: ['https://www.memenews.kr/memes/29'], keywords: ['이순채 선생님', '현실판 토스트 타이쿤', 'K-스폰지밥']}
  }
};
function applyKeywordNotes(memes) {
  for (const m of memes) {
    const n = KEYWORD_NOTES.memes[m.rank];
    if (!n) continue;
    m.aliases = [...new Set([...m.aliases, ...n.keywords])];
    m.originNote = n;
  }
}

// 2026-12-11 인스타그램 표시값: 로그인한 검색창에 #태그를 입력했을 때 제안 목록에 나오는 '게시물 N' 값.
// '500+' 같은 표시는 숫자만 적고(실제는 그 이상), '100개 미만'은 label로 적어 합계에서 뺍니다.
// 다음 최신화 때는 아래 값을 고치거나 위 PLATFORM_COUNTS 본문으로 옮겨도 됩니다.
const IG_COUNTS_20261211 = {
  48: {'예능의기원': {posts: null, label: '100 미만'}},
  49: {'얼음공부': {posts: null, label: '100 미만'}, '얼음공부챌린지': {posts: null, label: '100 미만'}, '얼음공부법': {posts: null, label: '100 미만'}},
  50: {'이순채': {posts: 500}},
  51: {'배우도전1일차': {posts: 100}, '배우도전': {posts: 500}, '배우도전2일차': {posts: null, label: '100 미만'}},
  52: {'윤정아챌린지': {posts: 100}},
  53: {'버터떡': {posts: 69000}},
  54: {'앙탈챌린지': {posts: 10000}},
  55: {'캐치캐치': {posts: 19000}},
  57: {'레드레드': {posts: 14000}, 'redred': {posts: 129000}},
  58: {'잇츠미': {posts: 18000}},
  62: {'식스세븐': {posts: 100}},
  65: {'라우럴': {posts: 500}},
  67: {'상동호수공원': {posts: 54000}, '감스트밈': {posts: 100}, '상동호수공원어디로가요': {posts: null, label: '100 미만'}, '감스트': {posts: 25000}}
};
for (const [rank, tags] of Object.entries(IG_COUNTS_20261211)) {
  const pc = PLATFORM_COUNTS.memes[rank];
  pc.tag_counts.Instagram = {...(pc.tag_counts.Instagram || {}), ...Object.fromEntries(Object.entries(tags).map(([t, v]) => [t, {...v, checked: '2026-12-11'}]))};
  for (const t of Object.keys(tags)) if (!pc.tags.includes(t)) pc.tags.push(t);
}
// 인스타 #redred는 곡 발매 전의 일반 게시물(와인 등)이 섞여 합계에서 뺍니다.
PLATFORM_COUNTS.memes[57].looseBy = {Instagram: ['redred']};
// #잇츠미는 같은 이름의 브랜드·업체 게시물이 섞여 유튜브·인스타 모두 합계에서 뺍니다.
PLATFORM_COUNTS.memes[58].loose = ['잇츠미'];

// 2026-12-11 추가 직접 확인. 주제 페이지·보도 수치는 이 태그 합계에 섞지 않습니다.
for (const [rank, tag, posts, approximate] of [[52,'윤정아챌린지',140,false],[54,'앙탈챌린지',5000,true],[56,'배드챌린지',387,false],[58,'잇츠미',6000,true],[62,'식스세븐',828,false],[68,'체포하겠어',12000,true]]) {
 const pc = PLATFORM_COUNTS.memes[rank] ||= {tags:[],loose:[],tag_counts:{},sound_counts:{}};
 if (!pc.tags.includes(tag)) pc.tags.push(tag);
 pc.tag_counts.YouTube ||= {}; pc.tag_counts.YouTube[tag] = {posts, approximate, checked:'2026-12-11', source:'https://www.youtube.com/hashtag/'+encodeURIComponent(tag)};
}

const SOCIAL_TAGS_20261211 = {"52":{"윤정아":{"posts":1000,"label":"1000+","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%9C%A4%EC%A0%95%EC%95%84/"},"윤정아윤정아":{"posts":500,"label":"500+","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%9C%A4%EC%A0%95%EC%95%84%EC%9C%A4%EC%A0%95%EC%95%84/"},"윤정아챌린지":{"posts":100,"label":"100+","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%9C%A4%EC%A0%95%EC%95%84%EC%B1%8C%EB%A6%B0%EC%A7%80/"}},"54":{"앙탈챌린지":{"posts":10000,"approximate":true,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%95%99%ED%83%88%EC%B1%8C%EB%A6%B0%EC%A7%80/"},"앙탈챌린지아기":{"posts":100,"label":"100+","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%95%99%ED%83%88%EC%B1%8C%EB%A6%B0%EC%A7%80%EC%95%84%EA%B8%B0/"},"앙탈챌린지❤️":{"posts":null,"label":"100개 미만","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%95%99%ED%83%88%EC%B1%8C%EB%A6%B0%EC%A7%80%E2%9D%A4%EF%B8%8F/"},"앙탈챌린지💗💗💗":{"posts":null,"label":"100개 미만","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%95%99%ED%83%88%EC%B1%8C%EB%A6%B0%EC%A7%80%F0%9F%92%97%F0%9F%92%97%F0%9F%92%97/"},"앙탈챌린지_투어스":{"posts":null,"label":"100개 미만","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%95%99%ED%83%88%EC%B1%8C%EB%A6%B0%EC%A7%80_%ED%88%AC%EC%96%B4%EC%8A%A4/"}},"56":{"배드챌린지":{"posts":500,"label":"500+","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EB%B0%B0%EB%93%9C%EC%B1%8C%EB%A6%B0%EC%A7%80/"},"배드챌린지막차":{"posts":null,"label":"100개 미만","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EB%B0%B0%EB%93%9C%EC%B1%8C%EB%A6%B0%EC%A7%80%EB%A7%89%EC%B0%A8/"},"배드챌린지원탑":{"posts":null,"label":"100개 미만","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EB%B0%B0%EB%93%9C%EC%B1%8C%EB%A6%B0%EC%A7%80%EC%9B%90%ED%83%91/"},"배드챌린지도보고":{"posts":null,"label":"100개 미만","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EB%B0%B0%EB%93%9C%EC%B1%8C%EB%A6%B0%EC%A7%80%EB%8F%84%EB%B3%B4%EA%B3%A0/"},"배드챌린지아기":{"posts":null,"label":"100개 미만","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EB%B0%B0%EB%93%9C%EC%B1%8C%EB%A6%B0%EC%A7%80%EC%95%84%EA%B8%B0/"}},"58":{"잇츠미":{"posts":18000,"approximate":true,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%9E%87%EC%B8%A0%EB%AF%B8/"},"잇츠미챌린지":{"posts":100,"label":"100+","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%9E%87%EC%B8%A0%EB%AF%B8%EC%B1%8C%EB%A6%B0%EC%A7%80/"}},"62":{"식스세븐":{"posts":100,"label":"100+","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%8B%9D%EC%8A%A4%EC%84%B8%EB%B8%90/"},"식스세븐챌린지":{"posts":null,"label":"100개 미만","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%8B%9D%EC%8A%A4%EC%84%B8%EB%B8%90%EC%B1%8C%EB%A6%B0%EC%A7%80/"},"식스세븐밈":{"posts":null,"label":"100개 미만","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%8B%9D%EC%8A%A4%EC%84%B8%EB%B8%90%EB%B0%88/"}},"68":{"체포하겠어":{"posts":16000,"approximate":true,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%B2%B4%ED%8F%AC%ED%95%98%EA%B2%A0%EC%96%B4/"},"체포하겠어🫵‼️":{"posts":100,"label":"100+","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%B2%B4%ED%8F%AC%ED%95%98%EA%B2%A0%EC%96%B4%F0%9F%AB%B5%E2%80%BC%EF%B8%8F/"},"체포하겠어챌린지":{"posts":500,"label":"500+","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%B2%B4%ED%8F%AC%ED%95%98%EA%B2%A0%EC%96%B4%EC%B1%8C%EB%A6%B0%EC%A7%80/"},"체포하겠어🚨":{"posts":null,"label":"100개 미만","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%B2%B4%ED%8F%AC%ED%95%98%EA%B2%A0%EC%96%B4%F0%9F%9A%A8/"},"체포하겠어아일릿":{"posts":null,"label":"100개 미만","approximate":false,"checked":"2026-12-11","source":"https://www.instagram.com/explore/tags/%EC%B2%B4%ED%8F%AC%ED%95%98%EA%B2%A0%EC%96%B4%EC%95%84%EC%9D%BC%EB%A6%BF/"}}};
const SOCIAL_SOUNDS_20261211 = [{"rank":68,"label":"체포하겠어 / ILLIT","posts":168800,"raw":"168.8K 동영상","url":"https://www.tiktok.com/music/%EC%B2%B4%ED%8F%AC%ED%95%98%EA%B2%A0%EC%96%B4-7696835094917548033","checked":"2026-12-11","platform":"TikTok","approximate":true},{"rank":58,"label":"It's Me / ILLIT","posts":223800,"raw":"223.8K 동영상","url":"https://www.tiktok.com/music/It's-Me-7631487835288274960","checked":"2026-12-11","platform":"TikTok","approximate":true},{"rank":56,"label":"BAD / ATEEZ","posts":93200,"raw":"93.2K 동영상","url":"https://www.tiktok.com/music/BAD-7641080354007664657","checked":"2026-12-11","platform":"TikTok","approximate":true},{"rank":54,"label":"OVERDRIVE / TWS","posts":812900,"raw":"812.9K 동영상","url":"https://www.tiktok.com/music/OVERDRIVE-7559540378391955472","checked":"2026-12-11","platform":"TikTok","approximate":true},{"rank":52,"label":"윤정아 윤정아 / 삼촌","posts":2786,"raw":"2786 동영상","url":"https://www.tiktok.com/music/%EC%9C%A4%EC%A0%95%EC%95%84-%EC%9C%A4%EC%A0%95%EC%95%84-7595051779574876946","checked":"2026-12-11","platform":"TikTok","approximate":false},{"rank":62,"label":"67 (Six Seven) / GAZAN","posts":719600,"raw":"719.6K 동영상","url":"https://www.tiktok.com/music/67-Six-Seven-7605186264477190161","checked":"2026-12-11","platform":"TikTok","approximate":true},{"rank":62,"label":"67 (Six Seven) / Gazan","posts":93000,"raw":"릴스 9.3만개","url":"https://www.instagram.com/reels/audio/1403262344623520/","checked":"2026-12-11","platform":"Instagram","approximate":true},{"rank":68,"label":"체포하겠어 / ILLIT","posts":87000,"raw":"릴스 8.7만개","url":"https://www.instagram.com/reels/audio/2344303366321798/","checked":"2026-12-11","platform":"Instagram","approximate":true},{"rank":56,"label":"BAD / ATEEZ","posts":180000,"raw":"릴스 18만개","url":"https://www.instagram.com/reels/audio/4589348141391057/","checked":"2026-12-11","platform":"Instagram","approximate":true},{"rank":58,"label":"It's Me / ILLIT","posts":140000,"raw":"릴스 14만개","url":"https://www.instagram.com/reels/audio/904130165962496/","checked":"2026-12-11","platform":"Instagram","approximate":true},{"rank":54,"label":"OVERDRIVE / 투어스","posts":150000,"raw":"릴스 15만개","url":"https://www.instagram.com/reels/audio/1067290718647092/","checked":"2026-12-11","platform":"Instagram","approximate":true}];

for(const [rank,tags]of Object.entries(SOCIAL_TAGS_20261211)){const pc=PLATFORM_COUNTS.memes[rank];pc.tag_counts.Instagram={...(pc.tag_counts.Instagram||{}),...tags};for(const tag of Object.keys(tags))if(!pc.tags.includes(tag))pc.tags.push(tag);}
PLATFORM_COUNTS.memes[52].looseBy={...(PLATFORM_COUNTS.memes[52].looseBy||{}),Instagram:['윤정아']};
for(const s of SOCIAL_SOUNDS_20261211){const pc=PLATFORM_COUNTS.memes[s.rank];pc.sound_counts[s.platform]||={};pc.sound_counts[s.platform][s.label]=s.posts;}
for (const rank of [59,60,61,63,64,66]) PLATFORM_COUNTS.memes[rank] ??= {tags:[],loose:[],tag_counts:{},sound_counts:{}};
