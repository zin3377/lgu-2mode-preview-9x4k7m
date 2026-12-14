/* LG유플러스 도매·판매점 SEG 공략 웹앱 — 데이터 계층 인터페이스
 *
 * 뮤즈(화면)와 피클(데이터·보안·배포)의 접점이다.
 * 화면(seg.js)은 아래 SegData 인터페이스만 호출하므로,
 * 피클은 이 파일의 구현만 교체하면 된다.
 *
 *   SegData.getStore()                  -> Promise<{id,name,address,lat,lng}>
 *   SegData.getBusinesses(radiusM)      -> Promise<Business[]>  // 반경 내 업체
 *   SegData.getBoard()                  -> Promise<Post[]>      // 교육·정책 자료
 *   SegData.saveStatus(bizId, status, memo) -> Promise<void>    // 공략 상태 저장
 *   SegData.loadStatuses()              -> Promise<{[bizId]:{status,memo,updatedAt}}>
 *
 * Business: {id,name,category,address,distanceM,dx,dy}
 *   category: 'food'|'cafe'|'retail'|'service'|'corp'
 *   dx,dy: 판매점 기준 동/북 방향 미터 오프셋 (지도 표시용.
 *          실연동 시 lat/lng에서 계산해 채우면 된다)
 * Post: {id,kind:'edu'|'policy',title,date,body}
 *
 * 판매점 정보(STORE)는 계약 전 샘플 적용분이다. 2026-12-14 전국 판매점리스트
 * (13,100행 · POS코드 기준 10,101곳)에서 서울 강남·서초·마포 5곳을 발췌해
 * 그중 1곳(강남)을 이 화면의 접속 판매점으로 쓴다. 나머지 4곳은 관리자
 * 콘솔(admin.html)의 판매점 계정 목록에 들어 있다.
 *   P397563 강남 핸드폰 성지 / 테헤란로 101 (역삼동) / 강북도매영업팀 · (주)동원아이티
 *   P603600 헤이HEY / 언주로 313 (역삼동) / 강동도매영업팀 · 서울강동도매직영점
 *   P302853 휴대폰아울렛 이수역점 / 서초대로 14 (방배동) / 강동도매영업팀 · 주식회사 드림엔아이
 *   P924735 스마트통신 / 독막로 146 (창전동) / 강북도매영업팀 · 서울남부도매직영점
 *   P871343 합정 휴대폰성지 폰싼집 / 양화로 45 (서교동) / 강동도매영업팀 · 드림엔아이투
 * 주소는 카카오 지오코딩으로 좌표를 얻었다. 주변 업체 집계는 샘플 데이터이며,
 * 실제 상권 집계는 피클이 카카오 로컬 API 등으로 교체한다. 고객 DB·개인정보는 수집하지 않는다.
 */
(function (global) {
  'use strict';

  var CATEGORIES = [
    { key: 'food', label: '음식', color: '#e6007e' },
    { key: 'cafe', label: '카페', color: '#f59e0b' },
    { key: 'retail', label: '동네상점', color: '#2563eb' },
    { key: 'service', label: '서비스', color: '#16a34a' },
    { key: 'corp', label: '소규모법인', color: '#7c3aed' }
  ];

  var STATUSES = [
    { key: 'none', label: '미접촉' },
    { key: 'visit', label: '방문' },
    { key: 'propose', label: '제안' },
    { key: 'open', label: '개통' }
  ];

  /* 접속 판매점: 실제 판매점리스트에서 발췌한 서울 강남 1곳(로그인 아이디 seg-gangnam은
     기존 체험 계정 그대로 둔다). posCode·agency·org는 리스트 원본 값이다. */
  var STORE = {
    id: 'seg-gangnam',
    name: '강남 핸드폰 성지',
    address: '서울특별시 강남구 테헤란로 101 1층 D-24호 (역삼동, 이즈타워)',
    lat: 37.49862,
    lng: 127.02807,
    posCode: 'P397563',
    agency: '(주)동원아이티',
    agencyType: '창업지원3',
    org: '강북도매영업팀'
  };

  /* 샘플 업체: 서울 강남·서초·마포 일대의 가상 업체다(실제 상호·주소 아님).
     dx/dy는 판매점(강남점) 기준 동/북 방향 미터 오프셋. */
  var SAMPLE_BUSINESSES = [
    ['역삼분식', 'food', '서울 강남구 테헤란로2길 14', 120, 40], ['테헤란밥상', 'food', '서울 강남구 테헤란로4길 21', -210, 90],
    ['역삼치킨', 'food', '서울 강남구 역삼로 158', 260, -140], ['강남대로횟집', 'food', '서울 강남구 강남대로 382', -80, -320],
    ['골목국수', 'food', '서울 강남구 테헤란로8길 9', 420, 180], ['논현족발', 'food', '서울 강남구 논현로 421', -480, -60],
    ['역삼국밥', 'food', '서울 강남구 역삼로7길 12', 640, 320], ['학동참숯갈비', 'food', '서울 강남구 학동로 210', -720, 410],
    ['테헤란카페', 'cafe', '서울 강남구 테헤란로 132', 90, -70], ['강남베이커리', 'cafe', '서울 강남구 테헤란로1길 25', -160, 210],
    ['역삼커피', 'cafe', '서울 강남구 역삼로3길 7', 330, 60], ['논현브런치', 'cafe', '서울 강남구 논현로85길 18', -390, -260],
    ['선릉로스터리', 'cafe', '서울 강남구 선릉로 326', 780, -240], ['강남디저트', 'cafe', '서울 강남구 강남대로 458', -860, 120],
    ['역삼동네슈퍼', 'retail', '서울 강남구 테헤란로3길 11', 150, 160], ['테헤란문구', 'retail', '서울 강남구 테헤란로5길 6', -270, -110],
    ['역삼꽃집', 'retail', '서울 강남구 역삼로 204', 380, -300], ['논현세탁', 'service', '서울 강남구 논현로105길 9', -520, 330],
    ['서초생활용품', 'retail', '서울 서초구 서초대로 210', -1400, -900], ['강남역신선마트', 'retail', '서울 서초구 강남대로 274', -2100, -600],
    ['서초세탁', 'service', '서울 서초구 사평대로 12', -900, -1100], ['서초헤어살롱', 'service', '서울 서초구 서초대로46길 22', -1600, -1400],
    ['반포카센터', 'service', '서울 서초구 반포대로 88', -2400, -900], ['(주)서초물산', 'corp', '서울 서초구 효령로 210', -2900, -500],
    ['합정네일', 'service', '서울 마포구 양화로 45', -6300, 2600], ['공덕부동산', 'service', '서울 마포구 마포대로 145', -7100, 3600],
    ['마포문구', 'retail', '서울 마포구 독막로 88', -8200, 2900], ['(주)합정테크', 'corp', '서울 마포구 동교로 130', -8600, 3000],
    ['(주)서교로지스', 'corp', '서울 마포구 월드컵로 210', -7400, 4400], ['(주)서강건설', 'corp', '서울 마포구 서강로 75', -8800, -800],
    ['삼성스마트솔루션', 'corp', '서울 강남구 테헤란로 521', 1120, 210], ['(주)정우식품', 'corp', '서울 서초구 효령로 88', -1380, -640],
    ['대치분식', 'food', '서울 강남구 영동대로 210', 2100, 900], ['도산카페', 'cafe', '서울 강남구 도산대로 120', -2400, 1100],
    ['(주)한강유통', 'corp', '서울 강남구 언주로 425', 2600, -1300], ['양재큰길마트', 'retail', '서울 서초구 강남대로 342', -1950, -1600],
    ['잠원횟집', 'food', '서울 서초구 잠원로 24', 3400, 1200], ['압구정카페', 'cafe', '서울 강남구 압구정로 172', -3600, 1800],
    ['(주)동아물류', 'corp', '서울 강남구 삼성로 320', 4200, -2100], ['방배할인창고', 'retail', '서울 서초구 방배로 66', -4500, -2600],
    ['성수정비마을', 'service', '서울 성동구 성수이로 24', 5100, 900], ['이촌호수식당', 'food', '서울 용산구 이촌로 120', -5600, 3200],
    ['잠실베이커리온', 'cafe', '서울 송파구 올림픽로 240', 6200, -3400], ['(주)서해산업', 'corp', '서울 영등포구 여의대로 108', -6800, -1200],
    ['광장가구거리', 'retail', '서울 광진구 아차산로 200', 7300, 2600], ['마포종합카센터', 'service', '서울 마포구 성산로 45', -7900, 4100],
    ['천호산들밥상', 'food', '서울 강동구 천호대로 110', 8400, -1800], ['여의도전망카페', 'cafe', '서울 영등포구 여의대로 24', -8800, -3600],
    ['(주)미래전자', 'corp', '서울 광진구 워커힐로 177', 9200, 3900], ['마포대형생활관', 'retail', '서울 마포구 마포대로 45', -9500, 900],
    ['성수세차타운', 'service', '서울 성동구 아차산로 77', 6600, 5600], ['(주)남부식품', 'corp', '서울 동작구 동작대로 12', -5200, -6100],
    ['사당바닷가식당', 'food', '서울 동작구 사당로 210', 2800, -4300], ['용산로컬로스터스', 'cafe', '서울 용산구 한강대로 88', -3100, 4600],
    ['성수공구상가', 'retail', '서울 성동구 성수이로 120', 4700, 4800], ['사당출장세탁', 'service', '서울 동작구 남부순환로 100', -2400, -5200]
  ].map(function (row, i) {
    var dx = row[3], dy = row[4];
    return {
      id: 'biz-' + (i + 1),
      name: row[0],
      category: row[1],
      address: row[2],
      dx: dx,
      dy: dy,
      distanceM: Math.round(Math.hypot(dx, dy))
    };
  });

  var SAMPLE_POSTS = [
    {
      id: 'post-1', kind: 'edu', date: '2026-12-13',
      title: '[교육] 소규모법인 SEG 공략 첫 방문 체크리스트',
      body: '첫 방문 시 확인할 것: 현재 통신사·약정 만료 시점, 회선 수, 인터넷·전화 사용 형태, 담당자 연락처 수령 여부. 고객 개인정보는 이 앱에 입력하지 않습니다.'
    },
    {
      id: 'post-2', kind: 'policy', date: '2026-12-12',
      title: '[정책] 12월 법인 결합 상품 정책 안내 (샘플)',
      body: '샘플 게시글입니다. 실제 정책 내용은 도매연구소팀이 등록합니다. 결합 할인 조건과 개통 절차를 이곳에서 공유합니다.'
    },
    {
      id: 'post-3', kind: 'edu', date: '2026-12-10',
      title: '[교육] 소상공인 업종별 제안 포인트',
      body: '음식·카페는 주문 전화와 와이파이, 동네상점은 카드 단말 연동, 서비스업은 예약 전화 중심으로 제안하면 반응이 좋습니다. (샘플 내용)'
    },
    {
      id: 'post-4', kind: 'policy', date: '2026-12-08',
      title: '[정책] 판매점 공략 상태 기록 기준',
      body: '미접촉 → 방문 → 제안 → 개통 순서로 기록합니다. 같은 업체를 여러 판매점이 중복 공략하지 않도록 상태 공유가 중요합니다. (샘플 내용)'
    }
  ];

  var STATUS_KEY = 'lguSeg.statuses.v1';

  function readStatuses() {
    try {
      var raw = global.localStorage.getItem(STATUS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }

  var SegData = {
    CATEGORIES: CATEGORIES,
    STATUSES: STATUSES,
    isSample: true,

    getStore: function () { return Promise.resolve(STORE); },

    getBusinesses: function (radiusM) {
      var list = SAMPLE_BUSINESSES.filter(function (b) { return b.distanceM <= radiusM; });
      list.sort(function (a, b) { return a.distanceM - b.distanceM; });
      return Promise.resolve(list);
    },

    getBoard: function () { return Promise.resolve(SAMPLE_POSTS.slice()); },

    loadStatuses: function () { return Promise.resolve(readStatuses()); },

    saveStatus: function (bizId, status, memo) {
      var all = readStatuses();
      all[bizId] = { status: status, memo: memo || '', updatedAt: new Date().toISOString() };
      try { global.localStorage.setItem(STATUS_KEY, JSON.stringify(all)); } catch (e) { /* 저장 실패 시에도 화면은 유지 */ }
      return Promise.resolve();
    }
  };

  /* 순수 로직(테스트 가능): 반경·업종 필터와 업종별 집계 */
  SegData._filter = function (list, radiusM, category) {
    return list.filter(function (b) {
      return b.distanceM <= radiusM && (!category || b.category === category);
    });
  };
  SegData._countByCategory = function (list) {
    var counts = {};
    CATEGORIES.forEach(function (c) { counts[c.key] = 0; });
    list.forEach(function (b) { if (b.category in counts) counts[b.category]++; });
    return counts;
  };
  SegData._sampleBusinesses = SAMPLE_BUSINESSES;

  global.SegData = SegData;
  if (typeof module !== 'undefined' && module.exports) module.exports = SegData;
})(typeof window !== 'undefined' ? window : globalThis);
