/* LG유플러스 도매·판매점 SEG 공략 웹앱 — 데이터 계층 인터페이스
 *
 * 뮤즈(화면)와 피클(데이터·보안·배포)의 접점이다.
 * 화면(seg.js)은 아래 SegData 인터페이스만 호출하므로,
 * 피클은 이 파일의 구현만 교체하면 된다.
 *
 *   SegData.getStore(loginId?)            -> Promise<{id,name,address,posCode,...}>
 *   SegData.getBusinesses(radiusM)        -> Promise<Business[]>  // 반경 내 주변 업체
 *   SegData.getBoard()                    -> Promise<Post[]>      // 교육·정책 자료
 *   SegData.getComparison(segment)        -> {title, rows, script} // SK·KT·알뜰폰 대비 비교표
 *   SegData.getOutreach(segment)          -> {sms, call}           // 문자·전화 멘트 기본 문구
 *   SegData.getRenewalTargets()           -> Promise<Target[]>     // 18~24개월 차 기변 대상
 *   SegData.saveStatus(bizId, status, memo)          -> Promise<void>
 *   SegData.loadStatuses()                           -> Promise<{}>
 *   SegData.loadRenewalContacts()                    -> Promise<{}>
 *   SegData.saveRenewalContact(id, status, memo)     -> Promise<void>
 *
 * Business: {id,name,category,segment,address,distanceM,dx,dy}
 *   segment: 'smb' | 'kids' | 'foreign'  (2027년 3대 SEG)
 *   dx,dy: 판매점 기준 동/북 방향 미터 오프셋 (지도 표시용. 실연동 시 주소 기반으로 계산해 채우면 된다)
 * Post: {id,kind:'edu'|'policy',segment:'smb'|'kids'|'foreign'|'all',title,date,body}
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
 * 주변 업체 집계는 서울 강남·서초·마포 일대의 가상 샘플이며, 실제 상권 집계는
 * 정식 버전에서 카카오 로컬 API 등으로 교체한다. 고객 DB·개인정보는 수집하지 않는다.
 *
 * 관리자 콘솔이 사내 PC CSV 를 반영하면 아래 브라우저 저장소에 전체 목록을 펴고,
 * 이 화면은 저장값이 있으면 샘플 대신 그것을 읽는다(서울 샘플은 관리자 기본값에 유지).
 *   lguSeg.businesses.v1   주변 업체 목록(관리자 반영본)
 *   lguSeg.stores.v1       판매점 계정 목록(관리자 반영본)
 *   lguSeg.targets.v1      개통실적·기변 대상 목록(관리자·앱 CSV 반영본)
 *   lguSeg.statuses.v1     공략 상태 기록
 *   lguSeg.renewalContact.v1  기변 대상 연락 상태 기록
 */
(function (global) {
  'use strict';

  var SEGMENTS = [
    {
      key: 'smb', label: '소상공인·소규모법인', short: '소상공인·법인', icon: '🏪',
      desc: '음식·카페·동네상점·서비스·소규모법인',
      honorific: '사장님'
    },
    {
      key: 'kids', label: '키즈', short: '키즈', icon: '🧸',
      desc: '학원·어린이집·키즈카페·아동용품',
      honorific: '원장님'
    },
    {
      key: 'foreign', label: '외국인', short: '외국인', icon: '🌏',
      desc: '외국인 상권·근로자 사업장·다문화',
      honorific: '대표님'
    }
  ];

  /* 업종 코드. segment 로 2027년 3대 SEG 에 묶는다. */
  var CATEGORIES = [
    { key: 'food', label: '음식', segment: 'smb', color: '#e6007e', note: '점심·주문 전화가 많은 시간대에 방문하면 반응이 좋습니다' },
    { key: 'cafe', label: '카페', segment: 'smb', color: '#f59e0b', note: '대기 손님용 와이파이·매장 음악·카드 단말을 함께 제안해 보세요' },
    { key: 'retail', label: '동네상점', segment: 'smb', color: '#2563eb', note: '카드 단말·매장 인터넷·CCTV 결합을 한 번에 제안하기 좋습니다' },
    { key: 'service', label: '서비스', segment: 'smb', color: '#16a34a', note: '예약 전화·대표번호·문자 발송을 묶으면 상담이 쉬워집니다' },
    { key: 'corp', label: '소규모법인', segment: 'smb', color: '#7c3aed', note: '회선 수·인터넷·법인 휴대폰을 합친 절감액부터 확인해 드리세요' },

    { key: 'academy', label: '학원·교육', segment: 'kids', color: '#f08c00', note: '학부모 안내·원생 위치확인·교직원 요금제를 함께 제안해 보세요' },
    { key: 'daycare', label: '어린이집·유치원', segment: 'kids', color: '#16a34a', note: '원내 CCTV·비상연락망·학부모 알림을 제안하기 좋습니다' },
    { key: 'kidsplay', label: '키즈카페·놀이', segment: 'kids', color: '#e6007e', note: '매장 와이파이·CCTV·방문 고객 이벤트를 함께 제안해 보세요' },
    { key: 'kidshop', label: '아동용품·의류', segment: 'kids', color: '#0ea5e9', note: '가족 결합·키즈폰·매장 인터넷을 한 번에 안내해 보세요' },

    { key: 'foreignfood', label: '외국인 식당·마트', segment: 'foreign', color: '#2563eb', note: '다국어 안내·국제전화·외국인 전용 요금제를 제안해 보세요' },
    { key: 'multiculture', label: '다문화·지원기관', segment: 'foreign', color: '#16a34a', note: '다국어 상담·가족 결합·선불 요금제를 안내하기 좋습니다' },
    { key: 'foreignwork', label: '외국인 근로자 사업장', segment: 'foreign', color: '#7c3aed', note: '외국인 근로자 단체 가입·국제전화·비대면 개통을 제안해 보세요' },
    { key: 'studyabroad', label: '유학·행정 서비스', segment: 'foreign', color: '#f59e0b', note: '유학생 비대면 개통·로밍·국제전화를 안내해 보세요' }
  ];

  var STATUSES = [
    { key: 'none', label: '미접촉' },
    { key: 'visit', label: '방문' },
    { key: 'propose', label: '제안' },
    { key: 'open', label: '개통' }
  ];

  /* 기변 대상 연락 상태 */
  var RENEWAL_STATUSES = [
    { key: 'none', label: '미연락', cls: 'none' },
    { key: 'notified', label: '안내완료', cls: 'visit' },
    { key: 'booked', label: '예약확정', cls: 'open' }
  ];

  /* 접속 판매점: 실제 판매점리스트에서 발췌한 서울 강남 1곳(로그인 아이디 seg-gangnam은
     기존 체험 계정 그대로 둔다). posCode·agency·org는 리스트 원본 값이다. */
  var STORE = {
    id: 'seg-gangnam',
    name: '강남 핸드폰 성지',
    address: '서울특별시 강남구 테헤란로 101 1층 D-24호 (역삼동, 이즈타워)',
    posCode: 'P397563',
    agency: '(주)동원아이티',
    agencyType: '창업지원3',
    org: '강북도매영업팀'
  };

  function catSegment(key) {
    var c = CATEGORIES.filter(function (x) { return x.key === key; })[0];
    return c ? c.segment : 'smb';
  }

  /* 샘플 업체: 서울 강남·서초·마포 등 서울 일대의 가상 업체다(실제 상호·주소 아님).
     dx/dy는 판매점(강남점) 기준 동/북 방향 미터 오프셋.
     앞선 54곳(소상공인·소규모법인) + 키즈 32곳 + 외국인 32곳 = 118곳. */
  var SAMPLE_SMB = [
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
  ];

  var SAMPLE_KIDS = [
    ['리틀별영어학원', 'academy', '서울 강남구 테헤란로 118', 130, -120], ['해맑은어린이집', 'daycare', '서울 강남구 테헤란로1길 18', -170, 150],
    ['키즈팡파크', 'kidsplay', '서울 강남구 역삼로 130', 240, 90], ['튼튼태권도학원', 'academy', '서울 강남구 테헤란로2길 22', -90, -280],
    ['꿈나무피아노학원', 'academy', '서울 강남구 역삼로3길 14', 330, -210], ['베이비몬스터 아동용품', 'kidshop', '서울 강남구 테헤란로4길 8', -260, -290],
    ['강남푸르미유치원', 'daycare', '서울 강남구 논현로 430', -520, 210], ['주니어코딩랩', 'academy', '서울 강남구 테헤란로 205', 60, 620],
    ['리틀체조클럽', 'kidsplay', '서울 강남구 선릉로 221', 480, 520], ['초록지붕어린이집', 'daycare', '서울 강남구 역삼로7길 25', -640, -310],
    ['키즈북스토어', 'kidshop', '서울 강남구 강남대로 390', -120, -820], ['수학의힘학원', 'academy', '서울 강남구 테헤란로8길 14', 560, 640],
    ['예술꿈미술학원', 'academy', '서울 강남구 학동로 220', -800, 1100], ['선릉제일유치원', 'daycare', '서울 강남구 선릉로 420', 1200, -640],
    ['점프업트램폴린', 'kidsplay', '서울 강남구 언주로 310', 1500, 300], ['대치탑영어학원', 'academy', '서울 강남구 영동대로 220', 1900, 1100],
    ['서초아이사랑어린이집', 'daycare', '서울 서초구 서초대로 190', -1900, -400], ['키즈스타일의류', 'kidshop', '서울 강남구 도산대로 150', -1500, 1300],
    ['압구정리틀발레', 'kidsplay', '서울 강남구 압구정로 210', -2300, 1300], ['양재하늘학원', 'academy', '서울 서초구 강남대로 320', -1700, -2100],
    ['잠원어린이집', 'daycare', '서울 서초구 잠원로 40', 3300, 1000], ['도산과학탐구학원', 'academy', '서울 강남구 언주로 650', 2800, 2000],
    ['반포키즈스위밍', 'kidsplay', '서울 서초구 반포대로 120', -2500, -3100], ['성수아동도서관', 'kidshop', '서울 성동구 성수이로 40', 4500, 900],
    ['용산리틀오케스트라', 'academy', '서울 용산구 한강대로 120', -3000, 3400], ['송파아이짐', 'kidsplay', '서울 송파구 올림픽로 210', 4100, -2000],
    ['영등포키즈월드', 'kidsplay', '서울 영등포구 여의대로 60', -6800, -1500], ['마포해피어린이집', 'daycare', '서울 마포구 독막로 90', -6200, 3100],
    ['강동리틀수학학원', 'academy', '서울 강동구 천호대로 150', 8200, -1500], ['광진키즈아울렛', 'kidshop', '서울 광진구 아차산로 220', 6500, 2900],
    ['동작아이발레', 'kidsplay', '서울 동작구 사당로 190', 2600, -4600], ['강북꿈키움학원', 'academy', '서울 강북구 도봉로 40', 6400, 7200]
  ];

  var SAMPLE_FOREIGN = [
    ['포하노이', 'foreignfood', '서울 강남구 테헤란로 126', 150, 80], ['사이공마트', 'foreignfood', '서울 강남구 테헤란로1길 30', -180, 220],
    ['글로벌브릿지', 'multiculture', '서울 강남구 역삼로 150', 250, -130], ['서울비즈니스이민행정사', 'studyabroad', '서울 강남구 테헤란로2길 12', -110, -290],
    ['강남외국인근로자센터', 'multiculture', '서울 강남구 테헤란로4길 22', 360, 170], ['포하롱', 'foreignfood', '서울 강남구 역삼로3길 9', -330, -180],
    ['다문화교육원', 'multiculture', '서울 강남구 논현로 440', -540, 190], ['유학네트강남센터', 'studyabroad', '서울 강남구 테헤란로 210', 70, 640],
    ['마닐라상회', 'foreignfood', '서울 강남구 선릉로 230', 460, 540], ['강남외국인지원센터', 'multiculture', '서울 강남구 역삼로7길 30', -650, -320],
    ['연길반점', 'foreignfood', '서울 강남구 강남대로 400', -130, -830], ['(주)알파전자', 'foreignwork', '서울 강남구 테헤란로8길 20', 570, 650],
    ['(주)한빛제조', 'foreignwork', '서울 강남구 학동로 240', -820, 1150], ['스터디북유학원', 'studyabroad', '서울 강남구 선릉로 430', 1250, -660],
    ['울란바토르', 'foreignfood', '서울 강남구 언주로 330', 1550, 320], ['대치다문화가족지원센터', 'multiculture', '서울 강남구 영동대로 230', 1950, 1150],
    ['(주)서초글로벌물류', 'foreignwork', '서울 서초구 서초대로 200', -1950, -420], ['중앙아시아마트', 'foreignfood', '서울 강남구 도산대로 160', -1550, 1350],
    ['압구정국제어학원', 'studyabroad', '서울 강남구 압구정로 220', -2350, 1350], ['(주)양재정밀', 'foreignwork', '서울 서초구 강남대로 330', -1750, -2150],
    ['(주)성수글로벌제조', 'foreignwork', '서울 성동구 성수이로 60', 4400, 950], ['이태원할랄마켓', 'foreignfood', '서울 용산구 이태원로 120', -3100, 3100],
    ['반포국제유학센터', 'studyabroad', '서울 서초구 반포대로 130', -2550, -3150], ['(주)용산글로벌인력', 'foreignwork', '서울 용산구 한강대로 150', -3050, 3450],
    ['(주)송파수출포장', 'foreignwork', '서울 송파구 올림픽로 220', 4200, -2050], ['동작다문화상담센터', 'multiculture', '서울 동작구 남부순환로 120', 2400, -3900],
    ['마포다문화가족지원센터', 'multiculture', '서울 마포구 월드컵로 50', -6600, 3600], ['영등포중국동포상가', 'foreignfood', '서울 영등포구 대림로 100', -7300, -2000],
    ['(주)강동글로벌제조', 'foreignwork', '서울 강동구 천호대로 180', 8300, -1600], ['광진외국인상담센터', 'multiculture', '서울 광진구 아차산로 230', 6600, 3000],
    ['노원유학플라자', 'studyabroad', '서울 노원구 동일로 1200', 7100, 6900], ['(주)금천외국인물류', 'foreignwork', '서울 금천구 시흥대로 40', -8900, -4100]
  ];

  function makeBusinesses(rows, startId) {
    return rows.map(function (row, i) {
      var dx = row[3], dy = row[4];
      return {
        id: 'biz-' + (startId + i),
        name: row[0],
        category: row[1],
        segment: catSegment(row[1]),
        address: row[2],
        dx: dx,
        dy: dy,
        distanceM: Math.round(Math.hypot(dx, dy))
      };
    });
  }

  var SAMPLE_BUSINESSES = []
    .concat(makeBusinesses(SAMPLE_SMB, 1))
    .concat(makeBusinesses(SAMPLE_KIDS, 101))
    .concat(makeBusinesses(SAMPLE_FOREIGN, 201));

  var SAMPLE_POSTS = [
    {
      id: 'post-1', kind: 'edu', segment: 'smb', date: '2026-12-17',
      title: '[교육] 소규모법인 SEG 공략 첫 방문 체크리스트',
      body: '첫 방문 시 확인할 것: 현재 통신사·약정 만료 시점, 회선 수, 인터넷·전화 사용 형태, 담당자 연락처 수령 여부. 고객 개인정보는 이 앱에 입력하지 않습니다.'
    },
    {
      id: 'post-2', kind: 'policy', segment: 'smb', date: '2026-12-16',
      title: '[정책] 12월 법인 결합 상품 정책 안내 (샘플)',
      body: '샘플 게시글입니다. 실제 정책 내용은 도매연구소팀이 등록합니다. 결합 할인 조건과 개통 절차를 이곳에서 공유합니다.'
    },
    {
      id: 'post-3', kind: 'edu', segment: 'smb', date: '2026-12-10',
      title: '[교육] 소상공인 업종별 제안 포인트',
      body: '음식·카페는 주문 전화와 와이파이, 동네상점은 카드 단말 연동, 서비스업은 예약 전화 중심으로 제안하면 반응이 좋습니다. (샘플 내용)'
    },
    {
      id: 'post-4', kind: 'policy', segment: 'all', date: '2026-12-08',
      title: '[정책] 판매점 공략 상태 기록 기준',
      body: '미접촉 → 방문 → 제안 → 개통 순서로 기록합니다. 같은 업체를 여러 판매점이 중복 공략하지 않도록 상태 공유가 중요합니다. (샘플 내용)'
    },
    {
      id: 'post-5', kind: 'edu', segment: 'kids', date: '2026-12-17',
      title: '[교육] 2027 키즈 SEG — 학원·어린이집·키즈카페 공략 가이드',
      body: '키즈 상권은 등·하원 시간대에 학부모와 원장님이 함께 있습니다. ① 학원·교습소는 학부모 안내 문자·원생 위치확인 서비스와 교직원 요금제를, ② 어린이집·유치원은 원내 CCTV·비상연락망·학부모 알림을, ③ 키즈카페·아동용품점은 매장 와이파이·CCTV·가족 결합(키즈폰)을 함께 제안해 보세요. (샘플 내용)'
    },
    {
      id: 'post-6', kind: 'edu', segment: 'foreign', date: '2026-12-17',
      title: '[교육] 2027 외국인 SEG — 외국인 상권·근로자 사업장 공략 가이드',
      body: '외국인 밀집 상권은 식당·마트·행정사가 모여 있어 한 곳을 개통하면 옆 가게 소개가 잘 이뤄집니다. 외국인 근로자 사업장은 사업주에게 단체 가입·월 일괄 청구·국제전화 혜택을 설명하고, 근로자에게는 다국어 안내와 비대면 개통 절차를 준비해 가세요. (샘플 내용)'
    },
    {
      id: 'post-7', kind: 'policy', segment: 'smb', date: '2026-12-18',
      title: '[정책] SK·KT·알뜰폰 대비 LG U+ 소상공인·법인 강점 (샘플)',
      body: '자료실 상단 비교표의 소상공인·소규모법인 항목을 현장에서 그대로 설명할 수 있게 정리한 요약입니다. 매장 인터넷·대표전화·CCTV 결합, 법인 회선 묶음, 개통·AS 대응을 중심으로 상담합니다. (샘플 내용 · 정책 변동 시 도매연구소팀 확정본으로 교체)'
    },
    {
      id: 'post-8', kind: 'policy', segment: 'kids', date: '2026-12-18',
      title: '[정책] SK·KT·알뜰폰 대비 LG U+ 키즈 강점 (샘플)',
      body: '자료실 상단 비교표의 키즈 항목을 학원·어린이집·학부모 상담에 맞게 정리한 요약입니다. 키즈 전용 요금제·위치 확인·가족 결합·원내 인터넷·CCTV를 중심으로 상담합니다. (샘플 내용 · 정책 변동 시 도매연구소팀 확정본으로 교체)'
    },
    {
      id: 'post-9', kind: 'policy', segment: 'foreign', date: '2026-12-18',
      title: '[정책] SK·KT·알뜰폰 대비 LG U+ 외국인 강점 (샘플)',
      body: '자료실 상단 비교표의 외국인 항목을 다국어 상담·국제전화·외국인 근로자 단체 가입 관점에서 정리한 요약입니다. (샘플 내용 · 정책 변동 시 도매연구소팀 확정본으로 교체)'
    }
  ];

  /* 세그먼트별 SK·KT·알뜰폰 대비 LG U+ 강점 비교표(샘플).
     화면의 비교표와 바로 복사하는 상담 멘트에 쓴다. */
  var COMPARISONS = {
    smb: {
      title: '소상공인·소규모법인',
      rows: [
        { item: '매장 인터넷·와이파이', lgu: '매장 전용 인터넷 + 공유기 설치, 매장 전화·CCTV와 결합 할인', sk: 'B 인터넷 별도, 매장 결합 상품 분리', kt: '비즈 인터넷 별도, 결합 상품 분리', mvno: '인터넷 결합 상품 거의 없음', win: 'lgu' },
        { item: '매장 CCTV', lgu: 'U+ CCTV 월 구독 + 설치 지원, 휴대폰 앱으로 실시간 확인', sk: '스마트 CCTV 별도 신청', kt: '올레 CCTV 별도 신청', mvno: '미제공', win: 'lgu' },
        { item: '대표전화·법인 회선', lgu: '대표번호·법인 휴대폰·인터넷을 한 장부로 묶어 월 일괄 관리', sk: '법인 요금제 중심, 인터넷과 결합 조건 별도 확인', kt: '법인 요금제 중심, 인터넷과 결합 조건 별도 확인', mvno: '법인 대표번호·후불 관리 제한', win: 'lgu' },
        { item: '개통·AS 대응', lgu: '직영·대리점 방문 즉시 개통, 담당 판매점이 직접 사후 관리', sk: '대리점 방문 개통', kt: '대리점 방문 개통', mvno: '온라인·셀프 개통 중심, 현장 AS 어려움', win: 'lgu' },
        { item: '소상공인 맞춤 지원', lgu: '매장 규모에 맞춘 결합 상품 설계, 판매점 담당자 방문 상담', sk: '지점 상담 중심', kt: '지점 상담 중심', mvno: '요금제 단품 중심', win: 'lgu' }
      ],
      script: '사장님, LG유플러스 도매·판매점 담당자입니다. 매장 인터넷과 대표전화·CCTV를 함께 묶으면 따로 쓰실 때보다 월 통신비를 줄일 수 있는 경우가 많습니다. SK·KT 대비 CCTV는 설치·구독 형태로 바로 확인하실 수 있고, 알뜰폰은 매장 인터넷·대표번호 결합이 어렵습니다. 회선 수와 현재 쓰시는 인터넷만 알려주시면 2분 안에 절감액을 계산해 드리겠습니다.'
    },
    kids: {
      title: '키즈',
      rows: [
        { item: '키즈 전용 요금제', lgu: '키즈 전용 요금제와 키즈폰 단말 라인업 운영', sk: '키즈 요금제·전용 단말 운영', kt: '키즈 요금제·전용 단말 운영', mvno: '저가 단품 요금제 중심, 전용 관리 기능 제한', win: 'lgu' },
        { item: '위치 확인·안심 기능', lgu: '키즈폰 위치 확인·안심 알림을 앱에서 한 번에 관리', sk: '위치 확인 앱 별도 제공', kt: '위치 확인 앱 별도 제공', mvno: '기능 제공 범위 제한', win: 'lgu' },
        { item: '가족 결합 할인', lgu: '학부모 회선과 키즈 회선을 가족 결합으로 묶어 할인', sk: '가족 결합 운영', kt: '가족 결합 운영', mvno: '가족 결합 거의 없음', win: 'lgu' },
        { item: '학원·어린이집 매장 상품', lgu: '원내 인터넷·CCTV·비상연락망을 한 번에 설계, 학부모 안내 자료 지원', sk: '매장 인터넷·CCTV 별도 신청', kt: '매장 인터넷·CCTV 별도 신청', mvno: '매장 상품 미제공', win: 'lgu' },
        { item: '개통·사후 관리', lgu: '담당 판매점이 방문 상담·개통·AS까지 연결', sk: '매장 방문 개통', kt: '매장 방문 개통', mvno: '온라인 개통 중심', win: 'lgu' }
      ],
      script: '원장님, LG유플러스 도매·판매점 담당자입니다. 키즈 요금제와 키즈폰 위치 확인 기능은 학부모님이 가장 많이 물어보시는 부분이고, 학부모 회선과 가족 결합으로 묶으면 할인 폭이 커집니다. 원내 인터넷·CCTV·비상연락망도 한 번에 설계해 드릴 수 있어요. 원생 수와 학부모 안내 계획만 알려주시면 맞춤 제안서를 만들어 드리겠습니다.'
    },
    foreign: {
      title: '외국인',
      rows: [
        { item: '다국어 안내·상담', lgu: '영어·중국어·베트남어 안내 자료와 상담 지원', sk: '일부 언어 안내, 지점별 대응', kt: '일부 언어 안내, 지점별 대응', mvno: '다국어 상담 지원 제한', win: 'lgu' },
        { item: '외국인 전용 요금제', lgu: '외국인 전용 요금제·선불 요금제 운영, 국제전화 혜택 결합', sk: '외국인 요금제 일부 운영', kt: '외국인 요금제 일부 운영', mvno: '저가 단품 중심, 국제전화 혜택 제한', win: 'lgu' },
        { item: '외국인 근로자 단체 가입', lgu: '사업장 단위 단체 가입·월 일괄 청구·담당자 전담 창구', sk: '법인 단체 가입 별도 협의', kt: '법인 단체 가입 별도 협의', mvno: '단체 가입·일괄 청구 어려움', win: 'lgu' },
        { item: '개통 편의', lgu: '외국인등록번호 기반 비대면 개통 절차 안내', sk: '대리점 방문 개통 중심', kt: '대리점 방문 개통 중심', mvno: '온라인 개통 절차 제한', win: 'lgu' },
        { item: '국제전화·로밍', lgu: '무료 국제전화·모국 로밍 패스를 함께 안내', sk: '국제전화 부가 상품 별도', kt: '국제전화 부가 상품 별도', mvno: '로밍·국제전화 부가 상품 제한', win: 'lgu' }
      ],
      script: '대표님, LG유플러스 도매·판매점 담당자입니다. 외국인 근로자분들은 국제전화와 모국 로밍 혜택을 많이 찾으시는데, 외국인 전용 요금제와 함께 사업장 단체 가입으로 월 일괄 청구까지 처리해 드릴 수 있습니다. 영어·중국어·베트남어 안내 자료도 준비되어 있어요. 근로자 수와 국적 구성을 알려주시면 견적을 정리해 드리겠습니다.'
    }
  };

  /* 세그먼트별 1인 근무 판매점주용 문자·전화 멘트 기본 문구 */
  var OUTREACH = {
    smb: {
      sms: '{name} 사장님, 안녕하세요. LG유플러스 {store} 담당자입니다. 매장 인터넷·대표전화·법인 휴대폰을 함께 묶으면 월 통신비를 줄일 수 있어요. 2분이면 절감액 확인해 드립니다. 방문 가능한 시간 편하실 때 알려주세요.',
      call: '{name} 사장님, 안녕하세요. LG유플러스 {store} 담당자입니다. 매장에서 {distance} 거리에 계셔서 인사드렸어요. 인터넷·전화·CCTV를 함께 쓰시면 결합으로 절감되는 경우가 많아 1분만 확인해 드려도 될까요?'
    },
    kids: {
      sms: '{name} 원장님, 안녕하세요. LG유플러스 {store} 담당자입니다. 키즈 요금제·키즈폰 위치 확인과 학부모 가족 결합, 원내 인터넷·CCTV를 한 번에 제안해 드릴 수 있어요. 원생 수만 알려주시면 맞춤 견적 보내드리겠습니다.',
      call: '{name} 원장님, 안녕하세요. LG유플러스 {store} 담당자입니다. {distance} 거리에서 인사드렸어요. 학부모님이 많이 찾으시는 키즈 요금제와 위치 확인, 원내 인터넷·CCTV 결합을 1분만 설명드려도 될까요?'
    },
    foreign: {
      sms: '{name} 대표님, 안녕하세요. LG유플러스 {store} 담당자입니다. 외국인 근로자 단체 가입·국제전화 혜택·다국어 안내를 한 번에 준비해 드릴 수 있어요. 근로자 수와 국적만 알려주시면 견적 정리해 드리겠습니다.',
      call: '{name} 대표님, 안녕하세요. LG유플러스 {store} 담당자입니다. {distance} 거리에서 인사드렸어요. 외국인 전용 요금제와 근로자 단체 가입, 국제전화 혜택을 1분만 안내드려도 될까요?'
    }
  };

  /* 18~24개월 차 기변 대상 서울 샘플. 기준일 2026-12-18 기준 12곳이 18~24개월 차에 들어온다.
     실제 서비스에서는 사내 PC 개통실적 CSV 를 업로드해 이 목록을 채운다. */
  var RENEWAL_SAMPLE = [
    { id: 'rn-1', name: '(주)서초물산', segment: 'smb', openedAt: '2024-12-05', device: '갤럭시 S24+', plan: '법인 100GB', lines: 8, storeName: '강남 핸드폰 성지', contact: '02-555-0101', address: '서울 서초구 효령로 210', dx: -2900, dy: -500 },
    { id: 'rn-2', name: '(주)합정테크', segment: 'smb', openedAt: '2024-12-20', device: '아이폰 16 프로', plan: '법인 150GB', lines: 5, storeName: '강남 핸드폰 성지', contact: '02-555-0102', address: '서울 마포구 동교로 130', dx: -8600, dy: 3000 },
    { id: 'rn-3', name: '대치탑영어학원', segment: 'kids', openedAt: '2025-01-08', device: '아이패드 + 키즈폰', plan: '키즈 55', lines: 12, storeName: '강남 핸드폰 성지', contact: '02-555-0103', address: '서울 강남구 영동대로 220', dx: 1900, dy: 1100 },
    { id: 'rn-4', name: '(주)한빛제조', segment: 'foreign', openedAt: '2025-01-22', device: '갤럭시 A56', plan: '외국인 근로자 요금제', lines: 22, storeName: '강남 핸드폰 성지', contact: '02-555-0104', address: '서울 강남구 학동로 240', dx: -820, dy: 1150 },
    { id: 'rn-5', name: '해맑은어린이집', segment: 'kids', openedAt: '2025-02-14', device: '갤럭시 S24', plan: '키즈 55', lines: 3, storeName: '강남 핸드폰 성지', contact: '02-555-0105', address: '서울 강남구 테헤란로1길 18', dx: -170, dy: 150 },
    { id: 'rn-6', name: '(주)정우식품', segment: 'smb', openedAt: '2025-03-04', device: '아이폰 15', plan: '법인 100GB', lines: 6, storeName: '강남 핸드폰 성지', contact: '02-555-0106', address: '서울 서초구 효령로 88', dx: -1380, dy: -640 },
    { id: 'rn-7', name: '서울비즈니스이민행정사', segment: 'foreign', openedAt: '2025-03-18', device: '갤럭시 S25', plan: '5G 스탠다드', lines: 2, storeName: '강남 핸드폰 성지', contact: '02-555-0107', address: '서울 강남구 테헤란로2길 12', dx: -110, dy: -290 },
    { id: 'rn-8', name: '(주)동아물류', segment: 'smb', openedAt: '2025-04-02', device: '갤럭시 S24', plan: '법인 100GB', lines: 11, storeName: '강남 핸드폰 성지', contact: '02-555-0108', address: '서울 강남구 삼성로 320', dx: 4200, dy: -2100 },
    { id: 'rn-9', name: '리틀별영어학원', segment: 'kids', openedAt: '2025-04-16', device: '아이패드', plan: '키즈 55', lines: 4, storeName: '강남 핸드폰 성지', contact: '02-555-0109', address: '서울 강남구 테헤란로 118', dx: 130, dy: -120 },
    { id: 'rn-10', name: '(주)성수글로벌제조', segment: 'foreign', openedAt: '2025-05-07', device: '갤럭시 A56', plan: '외국인 근로자 요금제', lines: 18, storeName: '강남 핸드폰 성지', contact: '02-555-0110', address: '서울 성동구 성수이로 60', dx: 4400, dy: 950 },
    { id: 'rn-11', name: '(주)한강유통', segment: 'smb', openedAt: '2025-05-21', device: '아이폰 16', plan: '법인 150GB', lines: 7, storeName: '강남 핸드폰 성지', contact: '02-555-0111', address: '서울 강남구 언주로 425', dx: 2600, dy: -1300 },
    { id: 'rn-12', name: '주니어코딩랩', segment: 'kids', openedAt: '2025-06-11', device: '갤럭시 S25', plan: '키즈 55', lines: 2, storeName: '강남 핸드폰 성지', contact: '02-555-0112', address: '서울 강남구 테헤란로 205', dx: 60, dy: 620 },
    { id: 'rn-13', name: '(주)미래전자', segment: 'smb', openedAt: '2025-08-14', device: '갤럭시 S24', plan: '법인 100GB', lines: 4, storeName: '강남 핸드폰 성지', contact: '02-555-0113', address: '서울 광진구 워커힐로 177', dx: 9200, dy: 3900 },
    { id: 'rn-14', name: '(주)서강건설', segment: 'smb', openedAt: '2024-10-02', device: '아이폰 15', plan: '법인 100GB', lines: 9, storeName: '강남 핸드폰 성지', contact: '02-555-0114', address: '서울 마포구 서강로 75', dx: -8800, dy: -800 },
    { id: 'rn-15', name: '이태원할랄마켓', segment: 'foreign', openedAt: '2025-06-27', device: '갤럭시 A56', plan: '외국인 요금제', lines: 2, storeName: '강남 핸드폰 성지', contact: '02-555-0115', address: '서울 용산구 이태원로 120', dx: -3100, dy: 3100 }
  ];

  var STATUS_KEY = 'lguSeg.statuses.v1';
  var RENEWAL_CONTACT_KEY = 'lguSeg.renewalContact.v1';
  var BIZ_KEY = 'lguSeg.businesses.v1';
  var STORES_KEY = 'lguSeg.stores.v1';
  var TARGETS_KEY = 'lguSeg.targets.v1';

  function readJSON(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      if (!raw) return fallback;
      var val = JSON.parse(raw);
      return val == null ? fallback : val;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, val) {
    try { global.localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch (e) { return false; }
  }

  function normalizeBusiness(b) {
    if (!b) return b;
    var out = {
      id: b.id || ('biz-' + String(b.name || '').length + '-' + String(b.address || '').length),
      name: b.name || '',
      category: b.category || 'retail',
      segment: b.segment || catSegment(b.category),
      address: b.address || '',
      dx: (typeof b.dx === 'number' && !isNaN(b.dx)) ? b.dx : null,
      dy: (typeof b.dy === 'number' && !isNaN(b.dy)) ? b.dy : null,
      distanceM: null
    };
    if (typeof b.distanceM === 'number' && !isNaN(b.distanceM)) out.distanceM = b.distanceM;
    else if (out.dx != null && out.dy != null) out.distanceM = Math.round(Math.hypot(out.dx, out.dy));
    if (b.storeId) out.storeId = b.storeId;
    if (b.memo) out.memo = b.memo;
    return out;
  }

  function activeBusinesses() {
    var stored = readJSON(BIZ_KEY, null);
    if (Array.isArray(stored) && stored.length) return stored.map(normalizeBusiness);
    return SAMPLE_BUSINESSES;
  }

  function activeTargets() {
    var stored = readJSON(TARGETS_KEY, null);
    if (Array.isArray(stored) && stored.length) return stored;
    return RENEWAL_SAMPLE.slice();
  }

  var SegData = {
    SEGMENTS: SEGMENTS,
    CATEGORIES: CATEGORIES,
    STATUSES: STATUSES,
    RENEWAL_STATUSES: RENEWAL_STATUSES,
    COMPARISONS: COMPARISONS,
    OUTREACH: OUTREACH,
    isSample: true,
    MAX_RADIUS: 10000,
    STORAGE_KEYS: {
      statuses: STATUS_KEY,
      renewalContact: RENEWAL_CONTACT_KEY,
      businesses: BIZ_KEY,
      stores: STORES_KEY,
      targets: TARGETS_KEY
    },

    segmentOf: function (key) {
      return SEGMENTS.filter(function (s) { return s.key === key; })[0] || SEGMENTS[0];
    },
    categoriesOf: function (segment) {
      return CATEGORIES.filter(function (c) { return c.segment === segment; });
    },

    getStore: function (loginId) {
      if (loginId) {
        var stores = readJSON(STORES_KEY, null);
        if (Array.isArray(stores)) {
          var s = stores.filter(function (x) { return x && x.loginId === loginId; })[0];
          if (s) {
            return Promise.resolve({
              id: s.id || 'seg-store', name: s.name, address: s.address || '',
              posCode: s.posCode || '', agency: s.agency || '', agencyType: s.agencyType || '',
              org: s.org || '', loginId: s.loginId, region: s.region || ''
            });
          }
        }
      }
      return Promise.resolve(STORE);
    },

    getBusinesses: function (radiusM) {
      var list = activeBusinesses().filter(function (b) {
        return b.distanceM == null || b.distanceM <= radiusM;
      });
      list.sort(function (a, b) {
        var da = a.distanceM == null ? Infinity : a.distanceM;
        var db = b.distanceM == null ? Infinity : b.distanceM;
        return da - db;
      });
      return Promise.resolve(list);
    },

    getBoard: function () { return Promise.resolve(SAMPLE_POSTS.slice()); },

    getComparison: function (segment) {
      return COMPARISONS[segment] || COMPARISONS.smb;
    },

    getOutreach: function (segment) {
      return OUTREACH[segment] || OUTREACH.smb;
    },

    getRenewalTargets: function () { return Promise.resolve(activeTargets()); },

    loadStatuses: function () { return Promise.resolve(readJSON(STATUS_KEY, {})); },

    saveStatus: function (bizId, status, memo) {
      var all = readJSON(STATUS_KEY, {});
      all[bizId] = { status: status, memo: memo || '', updatedAt: new Date().toISOString() };
      writeJSON(STATUS_KEY, all);
      return Promise.resolve();
    },

    loadRenewalContacts: function () { return Promise.resolve(readJSON(RENEWAL_CONTACT_KEY, {})); },

    saveRenewalContact: function (targetId, status, memo) {
      var all = readJSON(RENEWAL_CONTACT_KEY, {});
      all[targetId] = { status: status, memo: memo || '', updatedAt: new Date().toISOString() };
      writeJSON(RENEWAL_CONTACT_KEY, all);
      return Promise.resolve();
    },

    /* 순수 로직(테스트 가능): 반경·업종·세그먼트 필터와 업종별 집계 */
    _filter: function (list, radiusM, category, segment) {
      return list.filter(function (b) {
        if (b.distanceM != null && b.distanceM > radiusM) return false;
        if (category && b.category !== category) return false;
        if (segment && b.segment !== segment) return false;
        return true;
      });
    },
    _countByCategory: function (list) {
      var counts = {};
      CATEGORIES.forEach(function (c) { counts[c.key] = 0; });
      list.forEach(function (b) { if (b.category in counts) counts[b.category]++; });
      return counts;
    },
    _sampleBusinesses: SAMPLE_BUSINESSES,
    _renewalSample: RENEWAL_SAMPLE,
    _samplePosts: SAMPLE_POSTS,

    /* 기변 도래 계산: 개통일 기준 경과 개월 수와 24개월 도래일까지 남은 일수 */
    _renewalInfo: function (target, now) {
      var base = now ? new Date(now.getTime()) : new Date();
      base.setHours(0, 0, 0, 0);
      var parts = String(target.openedAt || '').split('-');
      var open = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      open.setHours(0, 0, 0, 0);
      if (isNaN(open.getTime())) return null;
      var months = (base.getFullYear() - open.getFullYear()) * 12 + (base.getMonth() - open.getMonth());
      if (base.getDate() < open.getDate()) months--;
      var due = new Date(open.getFullYear(), open.getMonth() + 24, open.getDate());
      var dday = Math.round((due.getTime() - base.getTime()) / 86400000);
      return {
        months: months,
        dday: dday,
        dueDate: due.getFullYear() + '-' + String(due.getMonth() + 1).padStart(2, '0') + '-' + String(due.getDate()).padStart(2, '0'),
        inWindow: months >= 18 && months <= 24,
        dueThisMonth: due.getFullYear() === base.getFullYear() && due.getMonth() === base.getMonth()
      };
    }
  };

  global.SegData = SegData;
  if (typeof module !== 'undefined' && module.exports) module.exports = SegData;
})(typeof window !== 'undefined' ? window : globalThis);
