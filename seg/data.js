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
 * 현재 구현은 프로토타입용 샘플 데이터다. 실제 주변 상권 집계는
 * 피클이 카카오 로컬 API 등으로 교체한다. 고객 DB·개인정보는 수집하지 않는다.
 */
(function (global) {
  'use strict';

  var CATEGORIES = [
    { key: 'food', label: '음식', color: '#e6007e' },
    { key: 'cafe', label: '카페', color: '#f59e0b' },
    { key: 'retail', label: '소매', color: '#2563eb' },
    { key: 'service', label: '서비스', color: '#16a34a' },
    { key: 'corp', label: '소규모법인', color: '#7c3aed' }
  ];

  var STATUSES = [
    { key: 'none', label: '미접촉' },
    { key: 'visit', label: '방문' },
    { key: 'propose', label: '제안' },
    { key: 'open', label: '개통' }
  ];

  var STORE = {
    id: 'sample-store',
    name: '샘플 판매점 (○○대리점 ○○점)',
    address: '서울특별시 ○○구 ○○로 000',
    lat: 37.5665,
    lng: 126.9780
  };

  /* 샘플 업체: 이름·주소는 전부 가상의 예시다. dx/dy는 판매점 기준 미터 오프셋. */
  var SAMPLE_BUSINESSES = [
    ['맛나분식', 'food', 120, 40], ['행복한밥상', 'food', -210, 90],
    ['청춘치킨', 'food', 260, -140], ['바다횟집', 'food', -80, -320],
    ['골목국수', 'food', 420, 180], ['황금족발', 'food', -480, -60],
    ['든든한한끼', 'food', 640, 320], ['참숯갈비', 'food', -720, 410],
    ['오후의카페', 'cafe', 90, -70], ['달콤베이커리', 'cafe', -160, 210],
    ['커피향기', 'cafe', 330, 60], ['브런치하우스', 'cafe', -390, -260],
    ['로스터리랩', 'cafe', 780, -240], ['디저트공방', 'cafe', -860, 120],
    ['동네슈퍼', 'retail', 150, 160], ['문구와책', 'retail', -270, -110],
    ['꽃피는집', 'retail', 380, -300], ['옷장정리', 'retail', -520, 330],
    ['생활용품점', 'retail', 910, 460], ['신선마트', 'retail', -1050, -420],
    ['깔끔세탁', 'service', 200, -190], ['헤어살롱봄', 'service', -120, 340],
    ['튼튼카센터', 'service', 460, 90], ['네일아트룸', 'service', -610, -380],
    ['부동산중개', 'service', 830, -520], ['인쇄·복사', 'service', -1240, 560],
    ['(주)한빛물산', 'corp', 300, 260], ['(주)대성테크', 'corp', -350, 150],
    ['미래로지스', 'corp', 540, -420], ['(주)청운건설', 'corp', -680, -190],
    ['스마트솔루션', 'corp', 1120, 210], ['(주)정우식품', 'corp', -1380, -640],
    ['먼동네식당', 'food', 2100, 900], ['외곽카페', 'cafe', -2400, 1100],
    ['(주)한강유통', 'corp', 2600, -1300], ['큰길마트', 'retail', -1950, -1600],
    ['강변횟집', 'food', 3400, 1200], ['숲속카페', 'cafe', -3600, 1800],
    ['(주)동아물류', 'corp', 4200, -2100], ['할인창고', 'retail', -4500, -2600],
    ['정비마을', 'service', 5100, 900], ['호수식당', 'food', -5600, 3200],
    ['베이커리카페온', 'cafe', 6200, -3400], ['(주)서해산업', 'corp', -6800, -1200],
    ['가구거리점', 'retail', 7300, 2600], ['종합카센터', 'service', -7900, 4100],
    ['산들밥상', 'food', 8400, -1800], ['전망좋은카페', 'cafe', -8800, -3600],
    ['(주)미래전자', 'corp', 9200, 3900], ['대형생활관', 'retail', -9500, 900],
    ['세차·정비타운', 'service', 6600, 5600], ['(주)남부식품', 'corp', -5200, -6100],
    ['바닷가식당', 'food', 2800, -4300], ['로컬로스터스', 'cafe', -3100, 4600],
    ['공구상가', 'retail', 4700, 4800], ['출장세탁', 'service', -2400, -5200]
  ].map(function (row, i) {
    var dx = row[2], dy = row[3];
    return {
      id: 'biz-' + (i + 1),
      name: row[0],
      category: row[1],
      address: '샘플 주소 ' + (i + 1) + ' (실데이터 연동 전)',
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
      body: '음식·카페는 주문 전화와 와이파이, 소매는 카드 단말 연동, 서비스업은 예약 전화 중심으로 제안하면 반응이 좋습니다. (샘플 내용)'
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
