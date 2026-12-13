/* ===== 샘플 데이터 (운영 시작 시 엑셀 업로드·JSON 복원으로 교체) ===== */
var SAMPLE =   {
  "companies": [
   {
    "id": "c01",
    "name": "(주)수완푸드",
    "industry": "요식업",
    "region": "광주 광산구",
    "address": "광주 광산구 목련로 320",
    "size": 12,
    "team": "광주팀",
    "status": "정상",
    "carrier": "KT",
    "contractEnd": "2027-03",
    "lines": "인터넷 1 · 폰 12",
    "stage": "제안·견적",
    "place": true,
    "localRank": 3,
    "blogRank": 2,
    "blogTop": 5,
    "rankChange": 1,
    "isNew": false,
    "lat": 35.17768,
    "lng": 126.829466,
    "activities": {
     "visit": true,
     "proposal": true,
     "quote": true,
     "contract": false,
     "activation": true
    },
    "competitors": [
     {
      "name": "KT 수완점",
      "lat": 35.180228,
      "lng": 126.831026,
      "rating": 3.6,
      "reviews": 28,
      "hours": "10:00-19:30",
      "recent": "결합 할인 안내 중",
      "address": "광주 광산구 목련로 349"
     },
     {
      "name": "SKT 수완중앙점",
      "lat": 35.175993,
      "lng": 126.830035,
      "rating": 3.9,
      "reviews": 72,
      "hours": "10:00-21:00",
      "recent": "공시지원금 상향 안내",
      "address": "광주 광산구 목련로 310-23"
     },
     {
      "name": "KT 수완역전점",
      "lat": 35.180746,
      "lng": 126.822879,
      "rating": 4.2,
      "reviews": 128,
      "hours": "10:00-19:00",
      "recent": "법인 회선 견적 안내 중",
      "address": "광주 광산구 하남대로261번길"
     },
     {
      "name": "SKT 하남점",
      "lat": 35.163396,
      "lng": 126.818041,
      "rating": 4.5,
      "reviews": 248,
      "hours": "09:30-19:00",
      "recent": "신규 개통 이벤트 진행 중",
      "address": "광주 광산구 임방울대로"
     },
     {
      "name": "알뜰폰 하남점",
      "lat": 35.176954,
      "lng": 126.868067,
      "rating": 4.8,
      "reviews": 54,
      "hours": "10:00-20:00",
      "recent": "기기 변경 프로모션 안내",
      "address": "광주 광산구 서강로 1"
     },
     {
      "name": "KT 하남역점",
      "lat": 35.237624,
      "lng": 126.864388,
      "rating": 3.8,
      "reviews": 118,
      "hours": "10:00-19:30",
      "recent": "사은품 증정 이벤트",
      "address": "광주 광산구 삼소로270번길"
     }
    ]
   },
   {
    "id": "c02",
    "name": "(주)첨단헬스케어",
    "industry": "헬스장",
    "region": "광주 북구",
    "address": "광주 북구 첨단중앙로170번길 54",
    "size": 8,
    "team": "광주팀",
    "status": "정상",
    "carrier": "SKT",
    "contractEnd": "2026-12",
    "lines": "인터넷 2 · 폰 8",
    "stage": "초기접촉",
    "place": true,
    "localRank": 5,
    "blogRank": 4,
    "blogTop": 3,
    "rankChange": 2,
    "isNew": true,
    "lat": 35.220104,
    "lng": 126.844729,
    "activities": {
     "visit": true,
     "proposal": true,
     "quote": true,
     "contract": false,
     "activation": false
    },
    "competitors": [
     {
      "name": "KT 첨단점",
      "lat": 35.221778,
      "lng": 126.849539,
      "rating": 4.3,
      "reviews": 118,
      "hours": "09:30-19:00",
      "recent": "신규 개통 이벤트 진행 중",
      "address": "광주 북구 첨단중앙로182번길"
     },
     {
      "name": "SKT 첨단중앙점",
      "lat": 35.21581,
      "lng": 126.849006,
      "rating": 4.6,
      "reviews": 210,
      "hours": "10:00-20:00",
      "recent": "기기 변경 프로모션 안내",
      "address": "광주 북구 첨단강변로99번길 66"
     },
     {
      "name": "KT 첨단역전점",
      "lat": 35.225183,
      "lng": 126.841575,
      "rating": 3.6,
      "reviews": 41,
      "hours": "10:00-19:30",
      "recent": "사은품 증정 이벤트",
      "address": "광주 북구 첨단과기로"
     },
     {
      "name": "SKT 용두점",
      "lat": 35.209168,
      "lng": 126.832081,
      "rating": 3.9,
      "reviews": 96,
      "hours": "10:00-21:00",
      "recent": "법인 견적 상담 진행",
      "address": "광주 북구 상완길"
     },
     {
      "name": "알뜰폰 용두점",
      "lat": 35.210595,
      "lng": 126.885255,
      "rating": 4.2,
      "reviews": 164,
      "hours": "10:00-19:00",
      "recent": "신규 매장 오픈 안내",
      "address": "광주 북구 양산로71번길"
     }
    ]
   },
   {
    "id": "c03",
    "name": "(주)강남테크",
    "industry": "IT서비스",
    "region": "서울 강남구",
    "address": "서울 강남구 테헤란로 156",
    "size": 32,
    "team": "서울팀",
    "status": "주의",
    "carrier": "LG유플러스",
    "contractEnd": "2028-06",
    "lines": "기업인터넷 3 · 폰 42",
    "stage": "계약검토",
    "place": true,
    "localRank": 18,
    "blogRank": 12,
    "blogTop": 1,
    "rankChange": -3,
    "isNew": false,
    "lat": 37.500822,
    "lng": 127.03696,
    "activities": {
     "visit": true,
     "proposal": true,
     "quote": false,
     "contract": true,
     "activation": false
    },
    "competitors": [
     {
      "name": "KT 역삼점",
      "lat": 37.501557,
      "lng": 127.038365,
      "rating": 3.7,
      "reviews": 28,
      "hours": "10:00-21:00",
      "recent": "법인 견적 상담 진행",
      "address": "서울 강남구 강남대로 376, 지상7층"
     },
     {
      "name": "SKT 역삼중앙점",
      "lat": 37.497638,
      "lng": 127.038789,
      "rating": 4.0,
      "reviews": 72,
      "hours": "10:00-19:00",
      "recent": "신규 매장 오픈 안내",
      "address": "서울 강남구 논현로 418"
     },
     {
      "name": "KT 역삼역전점",
      "lat": 37.506361,
      "lng": 127.031227,
      "rating": 4.3,
      "reviews": 128,
      "hours": "09:30-19:00",
      "recent": "결합 할인 안내 중",
      "address": "서울 강남구 봉은사로 150"
     },
     {
      "name": "SKT 선릉점",
      "lat": 37.492865,
      "lng": 127.017963,
      "rating": 4.6,
      "reviews": 248,
      "hours": "10:00-20:00",
      "recent": "공시지원금 상향 안내",
      "address": "서울 강남구 사임당로17길 95, 1층"
     },
     {
      "name": "알뜰폰 선릉점",
      "lat": 37.48548,
      "lng": 127.071481,
      "rating": 3.6,
      "reviews": 54,
      "hours": "10:00-19:30",
      "recent": "법인 회선 견적 안내 중",
      "address": "서울 강남구 삼성로 14"
     },
     {
      "name": "KT 선릉역점",
      "lat": 37.542912,
      "lng": 127.098533,
      "rating": 3.9,
      "reviews": 118,
      "hours": "10:00-21:00",
      "recent": "신규 개통 이벤트 진행 중",
      "address": "서울 강남구 아차산로69길 20"
     }
    ]
   },
   {
    "id": "c04",
    "name": "(주)홍대베이커리",
    "industry": "베이커리",
    "region": "서울 마포구",
    "address": "서울 마포구 홍익로 20",
    "size": 15,
    "team": "서울팀",
    "status": "정상",
    "carrier": "KT",
    "contractEnd": "무약정",
    "lines": "인터넷 1 · 폰 5",
    "stage": "초기접촉",
    "place": true,
    "localRank": 2,
    "blogRank": 1,
    "blogTop": 8,
    "rankChange": 0,
    "isNew": false,
    "lat": 37.554379,
    "lng": 126.922767,
    "activities": {
     "visit": true,
     "proposal": true,
     "quote": true,
     "contract": true,
     "activation": true
    },
    "competitors": [
     {
      "name": "KT 서교점",
      "lat": 37.555286,
      "lng": 126.925421,
      "rating": 4.4,
      "reviews": 118,
      "hours": "10:00-20:00",
      "recent": "공시지원금 상향 안내",
      "address": "서울 마포구 와우산로27길 62"
     },
     {
      "name": "SKT 서교중앙점",
      "lat": 37.55131,
      "lng": 126.923555,
      "rating": 4.7,
      "reviews": 210,
      "hours": "10:00-19:30",
      "recent": "법인 회선 견적 안내 중",
      "address": "서울 마포구 와우산로 76-1"
     },
     {
      "name": "KT 서교역전점",
      "lat": 37.561291,
      "lng": 126.920197,
      "rating": 3.7,
      "reviews": 41,
      "hours": "10:00-21:00",
      "recent": "신규 개통 이벤트 진행 중",
      "address": "서울 마포구 연남로5길 35"
     },
     {
      "name": "SKT 합정점",
      "lat": 37.550631,
      "lng": 126.905011,
      "rating": 4.0,
      "reviews": 96,
      "hours": "10:00-19:00",
      "recent": "기기 변경 프로모션 안내",
      "address": "서울 마포구 희우정로5길 28"
     },
     {
      "name": "알뜰폰 합정점",
      "lat": 37.532285,
      "lng": 126.95202,
      "rating": 4.3,
      "reviews": 164,
      "hours": "09:30-19:00",
      "recent": "사은품 증정 이벤트",
      "address": "서울 마포구 원효로 74"
     }
    ]
   },
   {
    "id": "c05",
    "name": "(주)해운대카페",
    "industry": "카페",
    "region": "부산 해운대구",
    "address": "부산 해운대구 중동1로 31",
    "size": 6,
    "team": "부산팀",
    "status": "정상",
    "carrier": "SKT",
    "contractEnd": "2027-05",
    "lines": "인터넷 1 · 폰 4",
    "stage": "제안·견적",
    "place": true,
    "localRank": 4,
    "blogRank": 3,
    "blogTop": 4,
    "rankChange": 1,
    "isNew": true,
    "lat": 35.162765,
    "lng": 129.162796,
    "activities": {
     "visit": true,
     "proposal": true,
     "quote": true,
     "contract": false,
     "activation": true
    },
    "competitors": [
     {
      "name": "KT 우동점",
      "lat": 35.163444,
      "lng": 129.165633,
      "rating": 3.8,
      "reviews": 28,
      "hours": "10:00-19:00",
      "recent": "기기 변경 프로모션 안내",
      "address": "부산 해운대구 중동2로10번길 21"
     },
     {
      "name": "SKT 우동중앙점",
      "lat": 35.160042,
      "lng": 129.163069,
      "rating": 4.1,
      "reviews": 72,
      "hours": "09:30-19:00",
      "recent": "사은품 증정 이벤트",
      "address": "부산 해운대구 해운대해변로 1410-26"
     },
     {
      "name": "KT 우동역전점",
      "lat": 35.170095,
      "lng": 129.162057,
      "rating": 4.4,
      "reviews": 128,
      "hours": "10:00-20:00",
      "recent": "법인 견적 상담 진행",
      "address": "부산 해운대구 우동2로30번길"
     },
     {
      "name": "SKT 센텀점",
      "lat": 35.16253,
      "lng": 129.142355,
      "rating": 4.7,
      "reviews": 248,
      "hours": "10:00-19:30",
      "recent": "신규 매장 오픈 안내",
      "address": "부산 해운대구 해운대로452번길"
     },
     {
      "name": "알뜰폰 센텀점",
      "lat": 35.136301,
      "lng": 129.184749,
      "rating": 3.7,
      "reviews": 54,
      "hours": "10:00-21:00",
      "recent": "결합 할인 안내 중",
      "address": "부산 해운대구 해운대구"
     },
     {
      "name": "KT 센텀역점",
      "lat": 35.178377,
      "lng": 129.242434,
      "rating": 4.0,
      "reviews": 118,
      "hours": "10:00-19:00",
      "recent": "공시지원금 상향 안내",
      "address": "부산 해운대구 부산광역시"
     }
    ]
   },
   {
    "id": "c06",
    "name": "(주)서면뷰티랩",
    "industry": "미용실",
    "region": "부산 부산진구",
    "address": "부산 부산진구 중앙대로 722-4",
    "size": 9,
    "team": "부산팀",
    "status": "정상",
    "carrier": "LG유플러스",
    "contractEnd": "2027-02",
    "lines": "인터넷 1 · 폰 7",
    "stage": "계약완료",
    "place": true,
    "localRank": 6,
    "blogRank": 5,
    "blogTop": 2,
    "rankChange": -1,
    "isNew": false,
    "lat": 35.157137,
    "lng": 129.059812,
    "activities": {
     "visit": true,
     "proposal": true,
     "quote": true,
     "contract": false,
     "activation": false
    },
    "competitors": [
     {
      "name": "KT 부전점",
      "lat": 35.156265,
      "lng": 129.062727,
      "rating": 4.5,
      "reviews": 118,
      "hours": "10:00-19:30",
      "recent": "신규 매장 오픈 안내",
      "address": "부산 부산진구 전포대로209번길 26"
     },
     {
      "name": "SKT 부전중앙점",
      "lat": 35.154358,
      "lng": 129.058551,
      "rating": 4.8,
      "reviews": 210,
      "hours": "10:00-21:00",
      "recent": "결합 할인 안내 중",
      "address": "부산 부산진구 중앙대로691번길 9"
     },
     {
      "name": "KT 부전역전점",
      "lat": 35.164601,
      "lng": 129.060107,
      "rating": 3.8,
      "reviews": 41,
      "hours": "10:00-19:00",
      "recent": "공시지원금 상향 안내",
      "address": "부산 부산진구 부전로 181"
     },
     {
      "name": "SKT 전포점",
      "lat": 35.162697,
      "lng": 129.03964,
      "rating": 4.1,
      "reviews": 96,
      "hours": "09:30-19:00",
      "recent": "법인 회선 견적 안내 중",
      "address": "부산 부산진구 당감로 11"
     },
     {
      "name": "알뜰폰 전포점",
      "lat": 35.125002,
      "lng": 129.075866,
      "rating": 4.4,
      "reviews": 164,
      "hours": "10:00-20:00",
      "recent": "신규 개통 이벤트 진행 중",
      "address": "부산 부산진구 우암로 190-15"
     }
    ]
   },
   {
    "id": "c07",
    "name": "(주)송도모터스",
    "industry": "자동차 정비",
    "region": "인천 연수구",
    "address": "인천 연수구 송도국제대로 150",
    "size": 21,
    "team": "인천팀",
    "status": "미노출",
    "carrier": "KT",
    "contractEnd": "2027-09",
    "lines": "인터넷 2 · 폰 15",
    "stage": "제안·견적",
    "place": false,
    "localRank": null,
    "blogRank": null,
    "blogTop": 0,
    "rankChange": 0,
    "isNew": false,
    "lat": 37.382302,
    "lng": 126.656254,
    "activities": {
     "visit": true,
     "proposal": false,
     "quote": false,
     "contract": false,
     "activation": false
    },
    "competitors": [
     {
      "name": "KT 송도점",
      "lat": 37.381544,
      "lng": 126.657843,
      "rating": 3.9,
      "reviews": 28,
      "hours": "09:30-19:00",
      "recent": "법인 회선 견적 안내 중",
      "address": "인천 연수구 송도국제대로 123"
     },
     {
      "name": "SKT 송도중앙점",
      "lat": 37.379605,
      "lng": 126.65778,
      "rating": 4.2,
      "reviews": 72,
      "hours": "10:00-20:00",
      "recent": "신규 개통 이벤트 진행 중",
      "address": "인천 연수구 송도문화로28번길 50"
     },
     {
      "name": "KT 송도역전점",
      "lat": 37.388174,
      "lng": 126.661893,
      "rating": 4.5,
      "reviews": 128,
      "hours": "10:00-19:30",
      "recent": "기기 변경 프로모션 안내",
      "address": "인천 연수구 송도국제대로 66"
     },
     {
      "name": "SKT 캠퍼스타운점",
      "lat": 37.388227,
      "lng": 126.634855,
      "rating": 4.8,
      "reviews": 248,
      "hours": "10:00-21:00",
      "recent": "사은품 증정 이벤트",
      "address": "인천 연수구 컨벤시아대로230번길 42"
     },
     {
      "name": "알뜰폰 캠퍼스타운점",
      "lat": 37.35024,
      "lng": 126.661763,
      "rating": 3.8,
      "reviews": 54,
      "hours": "10:00-19:00",
      "recent": "법인 견적 상담 진행",
      "address": "인천 연수구 인천신항대로"
     },
     {
      "name": "KT 캠퍼스타운역점",
      "lat": 37.367385,
      "lng": 126.738318,
      "rating": 4.1,
      "reviews": 118,
      "hours": "09:30-19:00",
      "recent": "신규 매장 오픈 안내",
      "address": "인천 연수구 봉화로"
     }
    ]
   },
   {
    "id": "c08",
    "name": "(주)부평키즈스쿨",
    "industry": "교육",
    "region": "인천 부평구",
    "address": "인천 부평구 길주로520",
    "size": 18,
    "team": "인천팀",
    "status": "주의",
    "carrier": "SKT",
    "contractEnd": "2026-12",
    "lines": "인터넷 1 · 폰 9",
    "stage": "계약검토",
    "place": true,
    "localRank": 14,
    "blogRank": 9,
    "blogTop": 1,
    "rankChange": 2,
    "isNew": false,
    "lat": 37.507315,
    "lng": 126.719829,
    "activities": {
     "visit": true,
     "proposal": true,
     "quote": true,
     "contract": false,
     "activation": false
    },
    "competitors": [
     {
      "name": "KT 부평점",
      "lat": 37.504862,
      "lng": 126.722914,
      "rating": 4.6,
      "reviews": 118,
      "hours": "10:00-21:00",
      "recent": "사은품 증정 이벤트",
      "address": "인천 부평구 길주남로 11"
     },
     {
      "name": "SKT 부평중앙점",
      "lat": 37.507315,
      "lng": 126.719829,
      "rating": 3.6,
      "reviews": 210,
      "hours": "10:00-19:00",
      "recent": "법인 견적 상담 진행",
      "address": "인천 부평구 길주로520"
     },
     {
      "name": "KT 부평역전점",
      "lat": 37.514939,
      "lng": 126.725761,
      "rating": 3.9,
      "reviews": 41,
      "hours": "09:30-19:00",
      "recent": "신규 매장 오픈 안내",
      "address": "인천 부평구 주부토로 223"
     },
     {
      "name": "SKT 산곡점",
      "lat": 37.515003,
      "lng": 126.704355,
      "rating": 4.2,
      "reviews": 96,
      "hours": "10:00-20:00",
      "recent": "결합 할인 안내 중",
      "address": "인천 부평구 마장로 412"
     },
     {
      "name": "알뜰폰 산곡점",
      "lat": 37.474938,
      "lng": 126.717639,
      "rating": 4.5,
      "reviews": 164,
      "hours": "10:00-19:30",
      "recent": "공시지원금 상향 안내",
      "address": "인천 부평구 만월북로112번길"
     }
    ]
   },
   {
    "id": "c09",
    "name": "(주)수성약국",
    "industry": "약국",
    "region": "대구 수성구",
    "address": "대구 수성구 달구벌대로",
    "size": 5,
    "team": "대구팀",
    "status": "정상",
    "carrier": "LG유플러스",
    "contractEnd": "무약정",
    "lines": "인터넷 1 · 폰 3",
    "stage": "초기접촉",
    "place": true,
    "localRank": 1,
    "blogRank": 2,
    "blogTop": 2,
    "rankChange": 0,
    "isNew": true,
    "lat": 35.8583,
    "lng": 128.6286,
    "activities": {
     "visit": true,
     "proposal": true,
     "quote": true,
     "contract": true,
     "activation": false
    },
    "competitors": [
     {
      "name": "KT 범어점",
      "lat": 35.856863,
      "lng": 128.629834,
      "rating": 4.0,
      "reviews": 28,
      "hours": "10:00-20:00",
      "recent": "결합 할인 안내 중",
      "address": "대구 수성구 동대구로56길"
     },
     {
      "name": "SKT 범어중앙점",
      "lat": 35.855558,
      "lng": 128.622055,
      "rating": 4.3,
      "reviews": 72,
      "hours": "10:00-19:30",
      "recent": "공시지원금 상향 안내",
      "address": "대구 수성구 범어천로 97"
     },
     {
      "name": "KT 범어역전점",
      "lat": 35.861337,
      "lng": 128.63542,
      "rating": 4.6,
      "reviews": 128,
      "hours": "10:00-21:00",
      "recent": "법인 회선 견적 안내 중",
      "address": "대구 수성구 범어로 133"
     },
     {
      "name": "SKT 만촌점",
      "lat": 35.87014,
      "lng": 128.614572,
      "rating": 3.6,
      "reviews": 248,
      "hours": "10:00-19:00",
      "recent": "신규 개통 이벤트 진행 중",
      "address": "대구 수성구 국채보상로159길 41"
     },
     {
      "name": "알뜰폰 만촌점",
      "lat": 35.827884,
      "lng": 128.61541,
      "rating": 3.9,
      "reviews": 54,
      "hours": "09:30-19:00",
      "recent": "기기 변경 프로모션 안내",
      "address": "대구 수성구 무학로"
     },
     {
      "name": "KT 만촌역점",
      "lat": 35.816628,
      "lng": 128.692142,
      "rating": 4.2,
      "reviews": 118,
      "hours": "10:00-20:00",
      "recent": "사은품 증정 이벤트",
      "address": "대구 수성구 욱수길"
     }
    ]
   },
   {
    "id": "c10",
    "name": "(주)상인치과",
    "industry": "치과",
    "region": "대구 달서구",
    "address": "대구 달서구 월배로 219",
    "size": 14,
    "team": "대구팀",
    "status": "정상",
    "carrier": "KT",
    "contractEnd": "2027-04",
    "lines": "인터넷 2 · 폰 11",
    "stage": "계약검토",
    "place": true,
    "localRank": 3,
    "blogRank": 2,
    "blogTop": 6,
    "rankChange": 3,
    "isNew": false,
    "lat": 35.819022,
    "lng": 128.537173,
    "activities": {
     "visit": true,
     "proposal": true,
     "quote": true,
     "contract": false,
     "activation": true
    },
    "competitors": [
     {
      "name": "KT 상인점",
      "lat": 35.818315,
      "lng": 128.539071,
      "rating": 4.7,
      "reviews": 118,
      "hours": "10:00-19:00",
      "recent": "신규 개통 이벤트 진행 중",
      "address": "대구 달서구 월곡로 266"
     },
     {
      "name": "SKT 상인중앙점",
      "lat": 35.818021,
      "lng": 128.53586,
      "rating": 3.7,
      "reviews": 210,
      "hours": "09:30-19:00",
      "recent": "기기 변경 프로모션 안내",
      "address": "대구 달서구 월배로 202"
     },
     {
      "name": "KT 상인역전점",
      "lat": 35.823598,
      "lng": 128.545794,
      "rating": 4.0,
      "reviews": 41,
      "hours": "10:00-20:00",
      "recent": "사은품 증정 이벤트",
      "address": "대구 달서구 월배로 316"
     },
     {
      "name": "SKT 월배점",
      "lat": 35.834393,
      "lng": 128.527419,
      "rating": 4.3,
      "reviews": 96,
      "hours": "10:00-19:30",
      "recent": "법인 견적 상담 진행",
      "address": "대구 달서구 월곡로94길"
     },
     {
      "name": "알뜰폰 월배점",
      "lat": 35.791898,
      "lng": 128.516167,
      "rating": 4.6,
      "reviews": 164,
      "hours": "10:00-21:00",
      "recent": "신규 매장 오픈 안내",
      "address": "대구 달서구 인흥3길"
     }
    ]
   },
   {
    "id": "c11",
    "name": "(주)유성플라워",
    "industry": "플라워",
    "region": "대전 유성구",
    "address": "대전 유성구 온천로 45",
    "size": 7,
    "team": "대전팀",
    "status": "주의",
    "carrier": "미확인",
    "contractEnd": "미확인",
    "lines": "인터넷 1 · 폰 2",
    "stage": "초기접촉",
    "place": true,
    "localRank": 11,
    "blogRank": 8,
    "blogTop": 1,
    "rankChange": -2,
    "isNew": false,
    "lat": 36.355684,
    "lng": 127.342605,
    "activities": {
     "visit": true,
     "proposal": true,
     "quote": false,
     "contract": false,
     "activation": false
    },
    "competitors": [
     {
      "name": "KT 봉명점",
      "lat": 36.353124,
      "lng": 127.344678,
      "rating": 4.1,
      "reviews": 28,
      "hours": "10:00-19:30",
      "recent": "법인 견적 상담 진행",
      "address": "대전 유성구 계룡로 127"
     },
     {
      "name": "SKT 봉명중앙점",
      "lat": 36.354357,
      "lng": 127.340383,
      "rating": 4.4,
      "reviews": 72,
      "hours": "10:00-21:00",
      "recent": "신규 매장 오픈 안내",
      "address": "대전 유성구 계룡로87번길 3"
     },
     {
      "name": "KT 봉명역전점",
      "lat": 36.357459,
      "lng": 127.352347,
      "rating": 4.7,
      "reviews": 128,
      "hours": "10:00-19:00",
      "recent": "결합 할인 안내 중",
      "address": "대전 유성구 문화원로146번길 7-14"
     },
     {
      "name": "SKT 구암점",
      "lat": 36.370175,
      "lng": 127.340484,
      "rating": 3.7,
      "reviews": 248,
      "hours": "09:30-19:00",
      "recent": "공시지원금 상향 안내",
      "address": "대전 유성구 대학로 99"
     },
     {
      "name": "알뜰폰 구암점",
      "lat": 36.332209,
      "lng": 127.315508,
      "rating": 4.0,
      "reviews": 54,
      "hours": "10:00-20:00",
      "recent": "법인 회선 견적 안내 중",
      "address": "대전 유성구 유성대로"
     },
     {
      "name": "KT 구암역점",
      "lat": 36.29483,
      "lng": 127.378785,
      "rating": 4.3,
      "reviews": 118,
      "hours": "10:00-19:30",
      "recent": "신규 개통 이벤트 진행 중",
      "address": "대전 유성구 복수남로11번길"
     }
    ]
   },
   {
    "id": "c12",
    "name": "(주)둔산마트",
    "industry": "마트",
    "region": "대전 서구",
    "address": "대전 서구 둔산로 100",
    "size": 42,
    "team": "대전팀",
    "status": "미노출",
    "carrier": "SKT",
    "contractEnd": "2027-01",
    "lines": "인터넷 2 · 폰 14",
    "stage": "제안·견적",
    "place": false,
    "localRank": null,
    "blogRank": null,
    "blogTop": 0,
    "rankChange": 0,
    "isNew": false,
    "lat": 36.350385,
    "lng": 127.384633,
    "activities": {
     "visit": true,
     "proposal": false,
     "quote": false,
     "contract": false,
     "activation": false
    },
    "competitors": [
     {
      "name": "KT 둔산점",
      "lat": 36.350385,
      "lng": 127.384633,
      "rating": 4.8,
      "reviews": 118,
      "hours": "09:30-19:00",
      "recent": "공시지원금 상향 안내",
      "address": "대전 서구 둔산로 100"
     },
     {
      "name": "SKT 둔산중앙점",
      "lat": 36.351029,
      "lng": 127.380435,
      "rating": 3.8,
      "reviews": 210,
      "hours": "10:00-20:00",
      "recent": "법인 회선 견적 안내 중",
      "address": "대전 서구 둔산로 62"
     },
     {
      "name": "KT 둔산역전점",
      "lat": 36.351442,
      "lng": 127.394993,
      "rating": 4.1,
      "reviews": 41,
      "hours": "10:00-19:30",
      "recent": "신규 개통 이벤트 진행 중",
      "address": "대전 서구 둔산로 155"
     },
     {
      "name": "SKT 탄방점",
      "lat": 36.366444,
      "lng": 127.382654,
      "rating": 4.4,
      "reviews": 96,
      "hours": "10:00-21:00",
      "recent": "기기 변경 프로모션 안내",
      "address": "대전 서구 34"
     },
     {
      "name": "알뜰폰 탄방점",
      "lat": 36.333801,
      "lng": 127.350949,
      "rating": 4.7,
      "reviews": 164,
      "hours": "10:00-19:00",
      "recent": "사은품 증정 이벤트",
      "address": "대전 서구 동서대로"
     }
    ]
   },
   {
    "id": "c13",
    "name": "(주)삼산인테리어",
    "industry": "인테리어",
    "region": "울산 남구",
    "address": "울산 남구 삼산로267번길 6-14",
    "size": 11,
    "team": "울산팀",
    "status": "정상",
    "carrier": "KT",
    "contractEnd": "2026-12",
    "lines": "인터넷 1 · 폰 6",
    "stage": "계약완료",
    "place": true,
    "localRank": 7,
    "blogRank": 4,
    "blogTop": 3,
    "rankChange": 1,
    "isNew": true,
    "lat": 35.539986,
    "lng": 129.336908,
    "activities": {
     "visit": true,
     "proposal": true,
     "quote": true,
     "contract": true,
     "activation": false
    },
    "competitors": [
     {
      "name": "KT 삼산점",
      "lat": 35.53739,
      "lng": 129.331419,
      "rating": 4.2,
      "reviews": 28,
      "hours": "10:00-21:00",
      "recent": "기기 변경 프로모션 안내",
      "address": "울산 남구 왕생로 43"
     },
     {
      "name": "SKT 삼산중앙점",
      "lat": 35.540269,
      "lng": 129.333038,
      "rating": 4.5,
      "reviews": 72,
      "hours": "10:00-19:00",
      "recent": "사은품 증정 이벤트",
      "address": "울산 남구 왕생로72번길 19"
     },
     {
      "name": "KT 삼산역전점",
      "lat": 35.538696,
      "lng": 129.343834,
      "rating": 4.8,
      "reviews": 128,
      "hours": "09:30-19:00",
      "recent": "법인 견적 상담 진행",
      "address": "울산 남구 정동로"
     },
     {
      "name": "SKT 신정점",
      "lat": 35.556417,
      "lng": 129.34163,
      "rating": 3.8,
      "reviews": 248,
      "hours": "10:00-20:00",
      "recent": "신규 매장 오픈 안내",
      "address": "울산 남구 화합로 340"
     },
     {
      "name": "알뜰폰 신정점",
      "lat": 35.528871,
      "lng": 129.298023,
      "rating": 4.1,
      "reviews": 54,
      "hours": "10:00-19:30",
      "recent": "결합 할인 안내 중",
      "address": "울산 남구 대공원로141번길"
     },
     {
      "name": "KT 신정역점",
      "lat": 35.472935,
      "lng": 129.334174,
      "rating": 4.4,
      "reviews": 118,
      "hours": "10:00-21:00",
      "recent": "공시지원금 상향 안내",
      "address": "울산 남구 처용산업3길"
     }
    ]
   },
   {
    "id": "c14",
    "name": "(주)달동동물병원",
    "industry": "동물병원",
    "region": "울산 남구",
    "address": "울산 남구 삼산로125번길",
    "size": 10,
    "team": "울산팀",
    "status": "주의",
    "carrier": "LG유플러스",
    "contractEnd": "2027-07",
    "lines": "인터넷 1 · 폰 5",
    "stage": "제안·견적",
    "place": true,
    "localRank": 16,
    "blogRank": null,
    "blogTop": 0,
    "rankChange": -1,
    "isNew": false,
    "lat": 35.5355,
    "lng": 129.3205,
    "activities": {
     "visit": true,
     "proposal": true,
     "quote": true,
     "contract": false,
     "activation": false
    },
    "competitors": [
     {
      "name": "KT 달동점",
      "lat": 35.536364,
      "lng": 129.316503,
      "rating": 3.6,
      "reviews": 118,
      "hours": "10:00-20:00",
      "recent": "신규 매장 오픈 안내",
      "address": "울산 남구 돋질로92번길 28"
     },
     {
      "name": "SKT 달동중앙점",
      "lat": 35.536364,
      "lng": 129.316503,
      "rating": 3.9,
      "reviews": 210,
      "hours": "10:00-19:30",
      "recent": "결합 할인 안내 중",
      "address": "울산 남구 돋질로92번길 28"
     },
     {
      "name": "KT 달동역전점",
      "lat": 35.533468,
      "lng": 129.32813,
      "rating": 4.2,
      "reviews": 41,
      "hours": "10:00-21:00",
      "recent": "공시지원금 상향 안내",
      "address": "울산 남구 번영로89번길"
     },
     {
      "name": "SKT 신정점",
      "lat": 35.551254,
      "lng": 129.328832,
      "rating": 4.5,
      "reviews": 96,
      "hours": "10:00-19:00",
      "recent": "법인 회선 견적 안내 중",
      "address": "울산 남구 옥교7길"
     },
     {
      "name": "알뜰폰 신정점",
      "lat": 35.532281,
      "lng": 129.280778,
      "rating": 4.8,
      "reviews": 164,
      "hours": "09:30-19:00",
      "recent": "신규 개통 이벤트 진행 중",
      "address": "울산 남구 이예로"
     }
    ]
   },
   {
    "id": "c15",
    "name": "(주)영통한의원",
    "industry": "한의원",
    "region": "수원 영통구",
    "address": "수원 영통구 매영로 721",
    "size": 8,
    "team": "수원팀",
    "status": "정상",
    "carrier": "SKT",
    "contractEnd": "무약정",
    "lines": "인터넷 1 · 폰 4",
    "stage": "초기접촉",
    "place": true,
    "localRank": 2,
    "blogRank": 3,
    "blogTop": 4,
    "rankChange": 2,
    "isNew": false,
    "lat": 37.25069,
    "lng": 127.071691,
    "activities": {
     "visit": true,
     "proposal": true,
     "quote": false,
     "contract": true,
     "activation": false
    },
    "competitors": [
     {
      "name": "KT 영통점",
      "lat": 37.25069,
      "lng": 127.071691,
      "rating": 4.3,
      "reviews": 28,
      "hours": "10:00-19:00",
      "recent": "법인 회선 견적 안내 중",
      "address": "수원 영통구 매영로 721"
     },
     {
      "name": "SKT 영통중앙점",
      "lat": 37.254108,
      "lng": 127.067407,
      "rating": 4.6,
      "reviews": 72,
      "hours": "09:30-19:00",
      "recent": "신규 개통 이벤트 진행 중",
      "address": "수원 영통구 영통로"
     },
     {
      "name": "KT 영통역전점",
      "lat": 37.24842,
      "lng": 127.078861,
      "rating": 3.6,
      "reviews": 128,
      "hours": "10:00-20:00",
      "recent": "기기 변경 프로모션 안내",
      "address": "수원 영통구 청명로 7"
     },
     {
      "name": "SKT 매탄점",
      "lat": 37.264977,
      "lng": 127.086315,
      "rating": 3.9,
      "reviews": 248,
      "hours": "10:00-19:30",
      "recent": "사은품 증정 이벤트",
      "address": "수원 영통구 청명산로 136"
     },
     {
      "name": "알뜰폰 매탄점",
      "lat": 37.253747,
      "lng": 127.030942,
      "rating": 4.2,
      "reviews": 54,
      "hours": "10:00-21:00",
      "recent": "법인 견적 상담 진행",
      "address": "수원 영통구 세권로 246"
     },
     {
      "name": "KT 매탄역점",
      "lat": 37.192594,
      "lng": 127.03268,
      "rating": 4.5,
      "reviews": 118,
      "hours": "10:00-19:00",
      "recent": "신규 매장 오픈 안내",
      "address": "수원 영통구 서부로"
     }
    ]
   },
   {
    "id": "c16",
    "name": "(주)인계세탁소",
    "industry": "세탁",
    "region": "수원 팔달구",
    "address": "수원 팔달구 권광로175번길 31-12",
    "size": 5,
    "team": "수원팀",
    "status": "미노출",
    "carrier": "KT",
    "contractEnd": "2027-08",
    "lines": "인터넷 1 · 폰 3",
    "stage": "계약검토",
    "place": false,
    "localRank": null,
    "blogRank": null,
    "blogTop": 0,
    "rankChange": 0,
    "isNew": false,
    "lat": 37.263335,
    "lng": 127.030205,
    "activities": {
     "visit": true,
     "proposal": false,
     "quote": false,
     "contract": false,
     "activation": false
    },
    "competitors": [
     {
      "name": "KT 인계점",
      "lat": 37.262684,
      "lng": 127.030072,
      "rating": 3.7,
      "reviews": 118,
      "hours": "10:00-19:30",
      "recent": "사은품 증정 이벤트",
      "address": "수원 팔달구 효원로 257"
     },
     {
      "name": "SKT 인계중앙점",
      "lat": 37.265068,
      "lng": 127.029484,
      "rating": 4.0,
      "reviews": 210,
      "hours": "10:00-21:00",
      "recent": "법인 견적 상담 진행",
      "address": "수원 팔달구 경수대로446번길 56"
     },
     {
      "name": "KT 인계역전점",
      "lat": 37.258513,
      "lng": 127.037392,
      "rating": 4.3,
      "reviews": 41,
      "hours": "10:00-19:00",
      "recent": "신규 매장 오픈 안내",
      "address": "수원 팔달구 효원로308번길"
     },
     {
      "name": "SKT 화서점",
      "lat": 37.274021,
      "lng": 127.047611,
      "rating": 4.6,
      "reviews": 96,
      "hours": "09:30-19:00",
      "recent": "결합 할인 안내 중",
      "address": "수원 팔달구 중부대로 293-3"
     },
     {
      "name": "알뜰폰 화서점",
      "lat": 37.276333,
      "lng": 126.994963,
      "rating": 3.6,
      "reviews": 164,
      "hours": "10:00-20:00",
      "recent": "공시지원금 상향 안내",
      "address": "수원 팔달구 동말로4번길 10"
     }
    ]
   },
   {
    "id": "c17",
    "name": "(주)분당학원",
    "industry": "학원",
    "region": "성남 분당구",
    "address": "성남 분당구 성남대로 333",
    "size": 25,
    "team": "성남팀",
    "status": "주의",
    "carrier": "LG유플러스",
    "contractEnd": "2027-06",
    "lines": "인터넷 3 · 폰 22",
    "stage": "계약완료",
    "place": true,
    "localRank": 9,
    "blogRank": 6,
    "blogTop": 2,
    "rankChange": 1,
    "isNew": true,
    "lat": 37.366234,
    "lng": 127.108114,
    "activities": {
     "visit": true,
     "proposal": true,
     "quote": true,
     "contract": false,
     "activation": true
    },
    "competitors": [
     {
      "name": "KT 정자점",
      "lat": 37.365536,
      "lng": 127.106283,
      "rating": 4.4,
      "reviews": 28,
      "hours": "09:30-19:00",
      "recent": "결합 할인 안내 중",
      "address": "성남 분당구 성남대로331번길 13"
     },
     {
      "name": "SKT 정자중앙점",
      "lat": 37.370278,
      "lng": 127.107512,
      "rating": 4.7,
      "reviews": 72,
      "hours": "10:00-20:00",
      "recent": "공시지원금 상향 안내",
      "address": "성남 분당구 성남대로 381"
     },
     {
      "name": "KT 정자역전점",
      "lat": 37.360219,
      "lng": 127.113166,
      "rating": 3.7,
      "reviews": 128,
      "hours": "10:00-19:30",
      "recent": "법인 회선 견적 안내 중",
      "address": "성남 분당구 불정로77번길 1"
     },
     {
      "name": "SKT 서현점",
      "lat": 37.373887,
      "lng": 127.127338,
      "rating": 4.0,
      "reviews": 248,
      "hours": "10:00-21:00",
      "recent": "신규 개통 이벤트 진행 중",
      "address": "성남 분당구 돌마로"
     },
     {
      "name": "알뜰폰 서현점",
      "lat": 37.384076,
      "lng": 127.072421,
      "rating": 4.3,
      "reviews": 54,
      "hours": "10:00-19:00",
      "recent": "기기 변경 프로모션 안내",
      "address": "성남 분당구 판교원로82번길 60"
     },
     {
      "name": "KT 서현역점",
      "lat": 37.326133,
      "lng": 127.041405,
      "rating": 4.6,
      "reviews": 118,
      "hours": "09:30-19:00",
      "recent": "사은품 증정 이벤트",
      "address": "성남 분당구 한남정맥"
     }
    ]
   },
   {
    "id": "c18",
    "name": "(주)상남주유소",
    "industry": "주유소",
    "region": "창원 성산구",
    "address": "창원 성산구 용지로117번길 21",
    "size": 16,
    "team": "창원팀",
    "status": "미노출",
    "carrier": "SKT",
    "contractEnd": "2026-12",
    "lines": "인터넷 1 · 폰 6",
    "stage": "제안·견적",
    "place": false,
    "localRank": null,
    "blogRank": null,
    "blogTop": 0,
    "rankChange": 0,
    "isNew": false,
    "lat": 35.227613,
    "lng": 128.677627,
    "activities": {
     "visit": true,
     "proposal": false,
     "quote": false,
     "contract": false,
     "activation": false
    },
    "competitors": [
     {
      "name": "KT 상남점",
      "lat": 35.227613,
      "lng": 128.677627,
      "rating": 3.8,
      "reviews": 118,
      "hours": "10:00-21:00",
      "recent": "신규 개통 이벤트 진행 중",
      "address": "창원 성산구 용지로117번길 21"
     },
     {
      "name": "SKT 상남중앙점",
      "lat": 35.231172,
      "lng": 128.680346,
      "rating": 4.1,
      "reviews": 210,
      "hours": "10:00-19:00",
      "recent": "기기 변경 프로모션 안내",
      "address": "창원 성산구 용지로169번길"
     },
     {
      "name": "KT 상남역전점",
      "lat": 35.220236,
      "lng": 128.683495,
      "rating": 4.4,
      "reviews": 41,
      "hours": "09:30-19:00",
      "recent": "사은품 증정 이벤트",
      "address": "창원 성산구 단정로 25"
     },
     {
      "name": "SKT 가음정점",
      "lat": 35.231929,
      "lng": 128.701274,
      "rating": 4.7,
      "reviews": 96,
      "hours": "10:00-20:00",
      "recent": "법인 견적 상담 진행",
      "address": "창원 성산구 비음로27번길"
     },
     {
      "name": "알뜰폰 가음정점",
      "lat": 35.251063,
      "lng": 128.653499,
      "rating": 3.7,
      "reviews": 164,
      "hours": "10:00-19:30",
      "recent": "신규 매장 오픈 안내",
      "address": "창원 성산구 태복산로"
     }
    ]
   }
  ],
  "scenarios": [
   {
    "id": "plan-change",
    "title": "요금제 변경",
    "inquiry": "지금 요금제가 비싸다고 느끼는 고객에게 더 맞는 요금제로 바꾸고 싶어요.",
    "keywords": [
     "요금제",
     "요금",
     "비싸",
     "데이터",
     "사용량",
     "변경",
     "할인",
     "부담",
     "줄이"
    ],
    "ucrm": [
     "현재 요금제와 월 사용량(데이터·통화·문자) 확인",
     "최근 3개월 요금 내역 확인",
     "약정 잔여 기간과 위약금 확인"
    ],
    "subscription": [
     "데이터 사용량 대비 요금제 적정 여부",
     "부가서비스 중복 가입 여부",
     "요금제 변경 가능 시점"
    ],
    "process": [
     "UCRM에서 현재 요금제와 사용 패턴 확인",
     "사용량에 맞는 하위·동급 요금제 2개 비교 안내",
     "변경 후 예상 요금과 유의사항 설명",
     "고객 동의 후 요금제 변경 처리"
    ],
    "guideText": "지금 쓰시는 요금제보다 사용량에 맞는 요금제로 바꾸면 매달 요금을 줄일 수 있어요. 데이터 사용량을 먼저 확인하고 딱 맞는 요금제를 골라드릴게요.",
    "products": [
     "5G 스탠다드 요금제",
     "LTE 든든 요금제"
    ],
    "cautions": [
     "약정 기간 중 변경 시 혜택이 달라질 수 있으니 변경 전 약정 조건을 꼭 확인하세요",
     "요금제 변경은 다음 청구 주기부터 적용될 수 있습니다"
    ],
    "targets": [
     {
      "label": "데이터 사용량 대비 상위 요금제 사용",
      "point": "사용량에 맞는 요금제로 바꾸면 절감 효과를 바로 보여주세요"
     },
     {
      "label": "요금 불만 제기 고객",
      "point": "요금 비교표로 절감액을 숫자로 제시하세요"
     }
    ]
   },
   {
    "id": "bundle-discount",
    "title": "결합 할인",
    "inquiry": "인터넷과 휴대폰을 같이 쓰는데 결합 할인을 받고 있는지 확인하고 싶어요.",
    "keywords": [
     "결합",
     "인터넷",
     "가족",
     "할인",
     "묶",
     "같이",
     "투게더"
    ],
    "ucrm": [
     "인터넷·휴대폰 결합 가입 여부 확인",
     "가족 결합 가능 회선 수 확인",
     "현재 적용 중인 결합 할인 금액 확인"
    ],
    "subscription": [
     "결합 대상 회선 수",
     "결합 할인 적용 여부",
     "가족 결합 가능 여부"
    ],
    "process": [
     "UCRM에서 결합 가입 상태 확인",
     "미적용 결합 상품 안내 및 적용 조건 설명",
     "결합 신청 접수 및 적용 예정일 안내",
     "다음 달 청구서에서 할인 적용 확인"
    ],
    "guideText": "휴대폰과 인터넷을 함께 쓰시면 결합 할인으로 매달 요금을 아낄 수 있어요. 지금 결합이 안 되어 있다면 바로 신청해드릴게요.",
    "products": [
     "U+ 투게더 결합",
     "가족 결합 할인"
    ],
    "cautions": [
     "결합 할인은 대표 회선과 가족 회선 조건을 모두 충족해야 적용됩니다",
     "결합 해지 시 할인도 함께 종료될 수 있습니다"
    ],
    "targets": [
     {
      "label": "결합 할인 미적용",
      "point": "월 절감액을 먼저 보여주면 신청 전환율이 높아요"
     },
     {
      "label": "가족 회선 2개 이상 보유",
      "point": "가족 결합으로 묶으면 할인 폭이 커져요"
     }
    ]
   },
   {
    "id": "cancel-defense",
    "title": "해지 방어",
    "inquiry": "고객이 해지하겠다고 합니다. 어떻게 대응하면 좋을까요?",
    "keywords": [
     "해지",
     "위약금",
     "그만",
     "타사",
     "불만",
     "약정",
     "유지"
    ],
    "ucrm": [
     "해지 사유 확인 (요금·품질·서비스·이사 등)",
     "약정 잔여 기간과 위약금 확인",
     "최근 요금 납부 내역과 연체 여부 확인",
     "결합 상품 가입 현황 확인",
     "최근 상담 이력 확인"
    ],
    "subscription": [
     "약정 만료까지 남은 기간",
     "위약금 발생 여부와 금액",
     "유지 시 제공 가능한 혜택"
    ],
    "process": [
     "해지 사유를 먼저 충분히 청취",
     "사유별 유지 혜택 안내 (요금 부담이면 요금제·결합 조정 제안)",
     "고객이 원하는 조건이 있으면 가능한 범위에서 조정 제안",
     "유지 의사가 없으면 해지 절차와 위약금 안내 후 해지 유보 처리"
    ],
    "guideText": "해지를 고민하시는 이유를 먼저 듣고, 그 이유에 맞는 해결책을 찾아드리는 게 먼저예요. 요금 때문이라면 요금제를 낮추거나 결합 할인을 적용해서 부담을 줄여드릴 수 있어요.",
    "products": [
     "5G 스탠다드 요금제",
     "U+ 투게더 결합"
    ],
    "cautions": [
     "해지 방어 과정에서 고객 의사에 반하는 강요성 유지는 하지 마세요",
     "위약금과 해지 절차는 고객이 요청하면 정확히 안내해야 합니다"
    ],
    "targets": [
     {
      "label": "약정 만료 3개월 이내",
      "point": "재약정 혜택을 먼저 제시하면 유지 가능성이 높아요"
     },
     {
      "label": "결합 할인 미적용",
      "point": "결합 적용으로 월 요금을 낮춰 해지 사유를 줄이세요"
     },
     {
      "label": "요금 불만으로 해지 문의",
      "point": "요금제 조정안을 숫자로 보여주고 선택하게 하세요"
     }
    ]
   },
   {
    "id": "device-change",
    "title": "기기 변경",
    "inquiry": "쓰던 폰을 바꾸고 싶은 고객에게 기기 변경 절차를 안내하고 싶어요.",
    "keywords": [
     "기기",
     "폰",
     "휴대폰",
     "교체",
     "할부",
     "개통",
     "기변",
     "바꾸고"
    ],
    "ucrm": [
     "현재 기기 사용 기간 확인 (24개월 이상 여부)",
     "할부 잔여금 확인",
     "기기변경 지원금·공시지원금 확인"
    ],
    "subscription": [
     "기기 사용 기간",
     "할부 잔여금",
     "지원금 적용 가능 여부"
    ],
    "process": [
     "UCRM에서 기기 사용 기간과 할부 잔금 확인",
     "변경 희망 기종과 지원금 안내",
     "기존 기기 반납·보상 조건 설명",
     "개통 일정 조율 및 변경 처리"
    ],
    "guideText": "지금 쓰시는 폰을 바꾸실 때 남은 할부금과 받을 수 있는 지원금을 먼저 확인해드릴게요. 원하시는 기종이 있으면 조건을 비교해서 안내해드릴게요.",
    "products": [
     "갤럭시 S 시리즈",
     "아이폰 시리즈"
    ],
    "cautions": [
     "할부 잔금이 남아 있으면 기기 변경 시 잔금을 정산해야 합니다",
     "공시지원금과 선택약정 중 유리한 쪽을 비교해 안내하세요"
    ],
    "targets": [
     {
      "label": "기기 24개월 이상 사용",
      "point": "지원금 조건이 가장 좋아지는 시점이라 안내하기 좋아요"
     },
     {
      "label": "할부 잔금 없음",
      "point": "추가 부담 없이 변경 가능하니 바로 진행하세요"
     }
    ]
   },
   {
    "id": "corp-plan",
    "title": "법인 요금제",
    "inquiry": "직원 10명 규모의 작은 회사에서 법인 요금제를 알아보고 있어요.",
    "keywords": [
     "법인",
     "회사",
     "사업자",
     "직원",
     "회선",
     "단체",
     "기업"
    ],
    "ucrm": [
     "법인 가입 자격(사업자등록증) 확인",
     "회선 수와 사용 패턴 확인",
     "법인 전용 요금제·할인 조건 확인"
    ],
    "subscription": [
     "법인 가입 가능 여부",
     "필요 회선 수",
     "법인 할인 적용 조건"
    ],
    "process": [
     "법인 정보와 필요 회선 수 확인",
     "법인 전용 요금제와 회선별 혜택 안내",
     "견적서 제공 및 가입 서류 안내",
     "개통 일정 조율"
    ],
    "guideText": "직원 수에 맞는 법인 요금제를 안내해드릴게요. 회선을 묶으면 요금도 줄고 관리도 한 번에 할 수 있어요.",
    "products": [
     "법인 5G 요금제",
     "법인 결합 상품"
    ],
    "cautions": [
     "법인 가입에는 사업자등록증 등 서류가 필요합니다",
     "회선 추가·변경 조건을 가입 전에 안내하세요"
    ],
    "targets": [
     {
      "label": "소규모 법인 5인 이하",
      "point": "소규모 법인 전용 혜택을 먼저 제시하세요"
     },
     {
      "label": "회선 5개 이상 필요",
      "point": "회선을 묶을수록 단가가 내려가니 견적으로 보여주세요"
     }
    ]
   }
  ],
  "products": [
   {
    "id": "p1",
    "name": "5G 스탠다드 요금제",
    "benefit": "데이터 12GB + 통화 무제한",
    "price": "월 55,000원",
    "conditions": "약정 24개월, 선택약정 25% 할인 적용 가능"
   },
   {
    "id": "p2",
    "name": "LTE 든든 요금제",
    "benefit": "데이터 6GB + 통화 무제한",
    "price": "월 38,500원",
    "conditions": "약정 24개월"
   },
   {
    "id": "p3",
    "name": "U+ 투게더 결합",
    "benefit": "인터넷+휴대폰 결합 시 월 최대 22,000원 할인",
    "price": "결합 시 할인 적용",
    "conditions": "인터넷 회선 1개 + 휴대폰 회선 1개 이상"
   },
   {
    "id": "p4",
    "name": "가족 결합 할인",
    "benefit": "가족 회선 묶으면 회선당 월 최대 11,000원 할인",
    "price": "회선 수에 따라 차등",
    "conditions": "가족 관계 증명 필요"
   },
   {
    "id": "p5",
    "name": "갤럭시 S 시리즈",
    "benefit": "공시지원금 또는 선택약정 중 선택",
    "price": "기종별 상이",
    "conditions": "신규·기기변경 가능, 할부 24개월"
   },
   {
    "id": "p6",
    "name": "아이폰 시리즈",
    "benefit": "공시지원금 또는 선택약정 중 선택",
    "price": "기종별 상이",
    "conditions": "신규·기기변경 가능, 할부 24개월"
   },
   {
    "id": "p7",
    "name": "법인 5G 요금제",
    "benefit": "회선당 데이터 12GB + 법인 전용 할인",
    "price": "월 49,500원/회선",
    "conditions": "사업자등록증 필요, 5회선 이상"
   },
   {
    "id": "p8",
    "name": "법인 결합 상품",
    "benefit": "인터넷+법인 회선 결합 할인",
    "price": "견적 별도",
    "conditions": "법인 명의 가입"
   }
  ]
 };

/* LG유플러스 지점 샘플 — 업체별 주변 지점(직영점·대리점). 실제 운영 시 교체 대상 샘플이다. */
var UPLUS_SAMPLE =   {
  "c01": [
   {
    "name": "LG유플러스 수완점",
    "type": "직영점",
    "lat": 35.175993,
    "lng": 126.830035,
    "hours": "10:00-20:00",
    "note": "결합·인터넷 상담",
    "address": "광주 광산구 목련로 310-23"
   },
   {
    "name": "LG유플러스 수완대리점",
    "type": "대리점",
    "lat": 35.185223,
    "lng": 126.826493,
    "hours": "09:30-19:30",
    "note": "U+ 가입·기변",
    "address": "광주 광산구 수완로9번길 34-4"
   },
   {
    "name": "LG유플러스 하남점",
    "type": "직영점",
    "lat": 35.176093,
    "lng": 126.798073,
    "hours": "10:00-19:30",
    "note": "기업 인터넷 상담",
    "address": "광주 광산구 손재로110번길 21"
   },
   {
    "name": "LG유플러스 하남역점",
    "type": "직영점",
    "lat": 35.123156,
    "lng": 126.804794,
    "hours": "10:00-20:00",
    "note": "법인 상담",
    "address": "광주 광산구 서도산길50번길"
   }
  ],
  "c02": [
   {
    "name": "LG유플러스 첨단점",
    "type": "직영점",
    "lat": 35.21581,
    "lng": 126.849006,
    "hours": "10:00-20:00",
    "note": "U+ 가입·기변",
    "address": "광주 북구 첨단강변로99번길 66"
   },
   {
    "name": "LG유플러스 첨단대리점",
    "type": "대리점",
    "lat": 35.228453,
    "lng": 126.845749,
    "hours": "09:30-19:30",
    "note": "기업 인터넷 상담",
    "address": "광주 북구 첨단과기로"
   },
   {
    "name": "LG유플러스 용두점",
    "type": "직영점",
    "lat": 35.219875,
    "lng": 126.819415,
    "hours": "10:00-19:30",
    "note": "법인 상담",
    "address": "광주 북구 비아로62번길 12"
   }
  ],
  "c03": [
   {
    "name": "LG유플러스 강남점",
    "type": "직영점",
    "lat": 37.497856,
    "lng": 127.036795,
    "hours": "10:00-20:00",
    "note": "기업 인터넷 상담",
    "address": "서울 강남구 논현로81길 13"
   },
   {
    "name": "LG유플러스 강남대리점",
    "type": "대리점",
    "lat": 37.507771,
    "lng": 127.036703,
    "hours": "09:30-19:30",
    "note": "법인 상담",
    "address": "서울 강남구 봉은사로38길 12"
   },
   {
    "name": "LG유플러스 선릉점",
    "type": "직영점",
    "lat": 37.506074,
    "lng": 127.004941,
    "hours": "10:00-19:30",
    "note": "결합·인터넷 상담",
    "address": "서울 강남구 신반포로 200, A-138호"
   },
   {
    "name": "LG유플러스 선릉역점",
    "type": "직영점",
    "lat": 37.457208,
    "lng": 126.987152,
    "hours": "10:00-20:00",
    "note": "U+ 가입·기변",
    "address": "서울 강남구 과천대로"
   }
  ],
  "c04": [
   {
    "name": "LG유플러스 홍대점",
    "type": "직영점",
    "lat": 37.551789,
    "lng": 126.922855,
    "hours": "10:00-20:00",
    "note": "법인 상담",
    "address": "서울 마포구 와우산로19길 6-11"
   },
   {
    "name": "LG유플러스 홍대대리점",
    "type": "대리점",
    "lat": 37.561897,
    "lng": 126.924955,
    "hours": "09:30-19:30",
    "note": "결합·인터넷 상담",
    "address": "서울 마포구 동교로38길 12"
   },
   {
    "name": "LG유플러스 합정점",
    "type": "직영점",
    "lat": 37.564366,
    "lng": 126.893699,
    "hours": "10:00-19:30",
    "note": "U+ 가입·기변",
    "address": "서울 마포구 증산로"
   }
  ],
  "c05": [
   {
    "name": "LG유플러스 해운대점",
    "type": "직영점",
    "lat": 35.160042,
    "lng": 129.163069,
    "hours": "10:00-20:00",
    "note": "결합·인터넷 상담",
    "address": "부산 해운대구 해운대해변로 1410-26"
   },
   {
    "name": "LG유플러스 해운대대리점",
    "type": "대리점",
    "lat": 35.172256,
    "lng": 129.166618,
    "hours": "09:30-19:30",
    "note": "U+ 가입·기변",
    "address": "부산 해운대구 좌동순환로 65"
   },
   {
    "name": "LG유플러스 센텀점",
    "type": "직영점",
    "lat": 35.176842,
    "lng": 129.138488,
    "hours": "10:00-19:30",
    "note": "기업 인터넷 상담",
    "address": "부산 해운대구 해운대로383번길"
   },
   {
    "name": "LG유플러스 센텀역점",
    "type": "직영점",
    "lat": 35.137585,
    "lng": 129.099928,
    "hours": "10:00-20:00",
    "note": "법인 상담",
    "address": "부산 해운대구 수영로 311"
   }
  ],
  "c06": [
   {
    "name": "LG유플러스 서면점",
    "type": "직영점",
    "lat": 35.156051,
    "lng": 129.057975,
    "hours": "10:00-20:00",
    "note": "U+ 가입·기변",
    "address": "부산 부산진구 서면로 60"
   },
   {
    "name": "LG유플러스 서면대리점",
    "type": "대리점",
    "lat": 35.163884,
    "lng": 129.064943,
    "hours": "09:30-19:30",
    "note": "기업 인터넷 상담",
    "address": "부산 부산진구 중앙대로 818"
   },
   {
    "name": "LG유플러스 전포점",
    "type": "직영점",
    "lat": 35.175809,
    "lng": 129.03725,
    "hours": "10:00-19:30",
    "note": "법인 상담",
    "address": "부산 부산진구 당감로109번길"
   }
  ],
  "c07": [
   {
    "name": "LG유플러스 송도점",
    "type": "직영점",
    "lat": 37.381992,
    "lng": 126.655983,
    "hours": "10:00-20:00",
    "note": "기업 인터넷 상담",
    "address": "인천 연수구 송도국제대로 150"
   },
   {
    "name": "LG유플러스 송도대리점",
    "type": "대리점",
    "lat": 37.387476,
    "lng": 126.663672,
    "hours": "09:30-19:30",
    "note": "법인 상담",
    "address": "인천 연수구 송도과학로27번길 55"
   },
   {
    "name": "LG유플러스 캠퍼스타운점",
    "type": "직영점",
    "lat": 37.403271,
    "lng": 126.641647,
    "hours": "10:00-19:30",
    "note": "결합·인터넷 상담",
    "address": "인천 연수구 신송로 248"
   },
   {
    "name": "LG유플러스 캠퍼스타운역점",
    "type": "직영점",
    "lat": 37.378589,
    "lng": 126.583092,
    "hours": "10:00-20:00",
    "note": "U+ 가입·기변",
    "address": "인천 연수구 연수구"
   }
  ],
  "c08": [
   {
    "name": "LG유플러스 부평점",
    "type": "직영점",
    "lat": 37.507315,
    "lng": 126.719829,
    "hours": "10:00-20:00",
    "note": "법인 상담",
    "address": "인천 부평구 길주로520"
   },
   {
    "name": "LG유플러스 부평대리점",
    "type": "대리점",
    "lat": 37.511259,
    "lng": 126.729973,
    "hours": "09:30-19:30",
    "note": "결합·인터넷 상담",
    "address": "인천 부평구 굴포로"
   },
   {
    "name": "LG유플러스 산곡점",
    "type": "직영점",
    "lat": 37.530647,
    "lng": 126.709936,
    "hours": "10:00-19:30",
    "note": "U+ 가입·기변",
    "address": "인천 부평구 봉오대로555번길5 효성동 78-1"
   }
  ],
  "c09": [
   {
    "name": "LG유플러스 범어점",
    "type": "직영점",
    "lat": 35.855558,
    "lng": 128.622055,
    "hours": "10:00-20:00",
    "note": "결합·인터넷 상담",
    "address": "대구 수성구 범어천로 97"
   },
   {
    "name": "LG유플러스 범어대리점",
    "type": "대리점",
    "lat": 35.859795,
    "lng": 128.637616,
    "hours": "09:30-19:30",
    "note": "U+ 가입·기변",
    "address": "대구 수성구 달구벌대로501길 11"
   },
   {
    "name": "LG유플러스 만촌점",
    "type": "직영점",
    "lat": 35.882741,
    "lng": 128.622347,
    "hours": "10:00-19:30",
    "note": "기업 인터넷 상담",
    "address": "대구 수성구 아양로14길"
   },
   {
    "name": "LG유플러스 만촌역점",
    "type": "직영점",
    "lat": 35.875963,
    "lng": 128.561314,
    "hours": "10:00-20:00",
    "note": "법인 상담",
    "address": "대구 수성구 문화로 261"
   }
  ],
  "c10": [
   {
    "name": "LG유플러스 상인점",
    "type": "직영점",
    "lat": 35.818021,
    "lng": 128.53586,
    "hours": "10:00-20:00",
    "note": "U+ 가입·기변",
    "address": "대구 달서구 월배로 202"
   },
   {
    "name": "LG유플러스 상인대리점",
    "type": "대리점",
    "lat": 35.820451,
    "lng": 128.546258,
    "hours": "09:30-19:30",
    "note": "기업 인터넷 상담",
    "address": "대구 달서구 송현로7길 26"
   },
   {
    "name": "LG유플러스 월배점",
    "type": "직영점",
    "lat": 35.846048,
    "lng": 128.537421,
    "hours": "10:00-19:30",
    "note": "법인 상담",
    "address": "대구 달서구 와룡로 150"
   }
  ],
  "c11": [
   {
    "name": "LG유플러스 유성점",
    "type": "직영점",
    "lat": 36.354357,
    "lng": 127.340383,
    "hours": "10:00-20:00",
    "note": "기업 인터넷 상담",
    "address": "대전 유성구 계룡로87번길 3"
   },
   {
    "name": "LG유플러스 유성대리점",
    "type": "대리점",
    "lat": 36.357459,
    "lng": 127.352347,
    "hours": "09:30-19:30",
    "note": "법인 상담",
    "address": "대전 유성구 문화원로146번길 7-14"
   },
   {
    "name": "LG유플러스 구암점",
    "type": "직영점",
    "lat": 36.380494,
    "lng": 127.348522,
    "hours": "10:00-19:30",
    "note": "결합·인터넷 상담",
    "address": "대전 유성구 가정로"
   },
   {
    "name": "LG유플러스 구암역점",
    "type": "직영점",
    "lat": 36.393256,
    "lng": 127.287558,
    "hours": "10:00-20:00",
    "note": "U+ 가입·기변",
    "address": "대전 유성구 등산로"
   }
  ],
  "c12": [
   {
    "name": "LG유플러스 둔산점",
    "type": "직영점",
    "lat": 36.351543,
    "lng": 127.380531,
    "hours": "10:00-20:00",
    "note": "법인 상담",
    "address": "대전 서구 둔산로 59"
   },
   {
    "name": "LG유플러스 둔산대리점",
    "type": "대리점",
    "lat": 36.351442,
    "lng": 127.394993,
    "hours": "09:30-19:30",
    "note": "결합·인터넷 상담",
    "address": "대전 서구 둔산로 155"
   },
   {
    "name": "LG유플러스 탄방점",
    "type": "직영점",
    "lat": 36.374744,
    "lng": 127.395791,
    "hours": "10:00-19:30",
    "note": "U+ 가입·기변",
    "address": "대전 서구 엑스포로123번길"
   }
  ],
  "c13": [
   {
    "name": "LG유플러스 삼산점",
    "type": "직영점",
    "lat": 35.540269,
    "lng": 129.333038,
    "hours": "10:00-20:00",
    "note": "결합·인터넷 상담",
    "address": "울산 남구 왕생로72번길 19"
   },
   {
    "name": "LG유플러스 삼산대리점",
    "type": "대리점",
    "lat": 35.53654,
    "lng": 129.3443,
    "hours": "09:30-19:30",
    "note": "U+ 가입·기변",
    "address": "울산 남구 정동로"
   },
   {
    "name": "LG유플러스 신정점",
    "type": "직영점",
    "lat": 35.560731,
    "lng": 129.35198,
    "hours": "10:00-19:30",
    "note": "기업 인터넷 상담",
    "address": "울산 남구 염포로"
   },
   {
    "name": "LG유플러스 신정역점",
    "type": "직영점",
    "lat": 35.590956,
    "lng": 129.301912,
    "hours": "10:00-20:00",
    "note": "법인 상담",
    "address": "울산 남구 성동길"
   }
  ],
  "c14": [
   {
    "name": "LG유플러스 옥동점",
    "type": "직영점",
    "lat": 35.536364,
    "lng": 129.316503,
    "hours": "10:00-20:00",
    "note": "U+ 가입·기변",
    "address": "울산 남구 돋질로92번길 28"
   },
   {
    "name": "LG유플러스 옥동대리점",
    "type": "대리점",
    "lat": 35.53118,
    "lng": 129.328568,
    "hours": "09:30-19:30",
    "note": "기업 인터넷 상담",
    "address": "울산 남구 도산로"
   },
   {
    "name": "LG유플러스 신정점",
    "type": "직영점",
    "lat": 35.556417,
    "lng": 129.34163,
    "hours": "10:00-19:30",
    "note": "법인 상담",
    "address": "울산 남구 화합로 340"
   }
  ],
  "c15": [
   {
    "name": "LG유플러스 영통점",
    "type": "직영점",
    "lat": 37.252684,
    "lng": 127.068599,
    "hours": "10:00-20:00",
    "note": "기업 인터넷 상담",
    "address": "수원 영통구 영통로"
   },
   {
    "name": "LG유플러스 영통대리점",
    "type": "대리점",
    "lat": 37.24842,
    "lng": 127.078861,
    "hours": "09:30-19:30",
    "note": "법인 상담",
    "address": "수원 영통구 청명로 7"
   },
   {
    "name": "LG유플러스 매탄점",
    "type": "직영점",
    "lat": 37.265961,
    "lng": 127.096971,
    "hours": "10:00-19:30",
    "note": "결합·인터넷 상담",
    "address": "수원 영통구 신수로"
   },
   {
    "name": "LG유플러스 매탄역점",
    "type": "직영점",
    "lat": 37.309247,
    "lng": 127.063739,
    "hours": "10:00-20:00",
    "note": "U+ 가입·기변",
    "address": "수원 영통구 한남정맥"
   }
  ],
  "c16": [
   {
    "name": "LG유플러스 인계점",
    "type": "직영점",
    "lat": 37.265068,
    "lng": 127.029484,
    "hours": "10:00-20:00",
    "note": "법인 상담",
    "address": "수원 팔달구 경수대로446번길 56"
   },
   {
    "name": "LG유플러스 인계대리점",
    "type": "대리점",
    "lat": 37.257669,
    "lng": 127.036097,
    "hours": "09:30-19:30",
    "note": "결합·인터넷 상담",
    "address": "수원 팔달구 권선로766번길"
   },
   {
    "name": "LG유플러스 화서점",
    "type": "직영점",
    "lat": 37.272277,
    "lng": 127.060829,
    "hours": "10:00-19:30",
    "note": "U+ 가입·기변",
    "address": "수원 팔달구 광교호수공원로 20"
   }
  ],
  "c17": [
   {
    "name": "LG유플러스 정자점",
    "type": "직영점",
    "lat": 37.368013,
    "lng": 127.105515,
    "hours": "10:00-20:00",
    "note": "결합·인터넷 상담",
    "address": "성남 분당구 정자일로 197"
   },
   {
    "name": "LG유플러스 정자대리점",
    "type": "대리점",
    "lat": 37.360219,
    "lng": 127.113166,
    "hours": "09:30-19:30",
    "note": "U+ 가입·기변",
    "address": "성남 분당구 불정로77번길 1"
   },
   {
    "name": "LG유플러스 서현점",
    "type": "직영점",
    "lat": 37.372547,
    "lng": 127.138504,
    "hours": "10:00-19:30",
    "note": "기업 인터넷 상담",
    "address": "성남 분당구 불정로376번길"
   },
   {
    "name": "LG유플러스 서현역점",
    "type": "직영점",
    "lat": 37.420094,
    "lng": 127.12661,
    "hours": "10:00-20:00",
    "note": "법인 상담",
    "address": "성남 분당구 성남대로 997"
   }
  ],
  "c18": [
   {
    "name": "LG유플러스 상남점",
    "type": "직영점",
    "lat": 35.227613,
    "lng": 128.677627,
    "hours": "10:00-20:00",
    "note": "U+ 가입·기변",
    "address": "창원 성산구 용지로117번길 21"
   },
   {
    "name": "LG유플러스 상남대리점",
    "type": "대리점",
    "lat": 35.220236,
    "lng": 128.683495,
    "hours": "09:30-19:30",
    "note": "기업 인터넷 상담",
    "address": "창원 성산구 단정로 25"
   },
   {
    "name": "LG유플러스 가음정점",
    "type": "직영점",
    "lat": 35.229116,
    "lng": 128.71175,
    "hours": "10:00-19:30",
    "note": "법인 상담",
    "address": "창원 성산구 육교"
   }
  ]
 };

/* =========================================================================
   LG유플러스 2모드 웹앱 — 정적 버전 (1안)
   서버·DB 없이 브라우저에서 바로 동작합니다. 모든 저장은 localStorage.
   ========================================================================= */
(function () {
  'use strict';

  var KEY = 'lgu.plan1.v1';
  var KST = 'Asia/Seoul';
  var ACTS = [
    { key: 'visit', label: '방문상담', desc: '대표·담당자 방문 상담' },
    { key: 'proposal', label: '제안서 전달', desc: '법인 요금제·상품 제안서 전달' },
    { key: 'quote', label: '견적 제출', desc: '회선·단말 견적서 제출' },
    { key: 'contract', label: '계약 검토', desc: '약정 조건·계약서 검토' },
    { key: 'activation', label: '개통 완료', desc: '회선 개통 · 서비스 확인' }
  ];
  // 이전 버전(소상공인 마케팅 활동) 저장값을 법인 영업 활동으로 옮긴다.
  var LEGACY_ACT = { place: 'proposal', photo: 'quote', blog: 'contract', review: 'activation' };
  var LEGACY_LABEL = { '방문 상담': '방문상담', '플레이스 정보': '제안서 전달', '사진 등록': '견적 제출', '블로그 포스팅': '계약 검토', '리뷰 안내': '개통 완료' };
  var TONES = { formal: '정중형', concise: '간결형', guide: '안내형' };

  /* ---------- 유틸 ---------- */
  function $(id) { return document.getElementById(id); }
  function $$(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : (d == null ? 0 : d); }
  function fmtDist(m) { return m < 1000 ? Math.round(m) + 'm' : (m / 1000).toFixed(1) + 'km'; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function hasJong(word) {
    var t = String(word || '').trim();
    if (!t) return false;
    var c = t.charCodeAt(t.length - 1);
    if (c < 0xAC00 || c > 0xD7A3) return false;
    return (c - 0xAC00) % 28 !== 0;
  }
  function withJosa(word, jong, noJong) { return String(word || '') + (hasJong(word) ? jong : noJong); }
  var toastTimer = null;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }
  function setText(id, v) { var e = $(id); if (e) e.textContent = v; }

  function kstParts(d) {
    var parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: KST, year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short',
      hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(d);
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    return o;
  }
  function fmtKstClock(d) {
    var p = kstParts(d);
    return p.month + '.' + p.day + ' (' + p.weekday + ') ' + p.hour + ':' + p.minute + ' KST';
  }
  function fmtKstShort(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    var p = kstParts(d);
    return p.month + '.' + p.day + ' ' + p.hour + ':' + p.minute;
  }
  function weekRange() {
    var p = kstParts(new Date());
    var base = Date.UTC(num(p.year), num(p.month) - 1, num(p.day));
    var dow = new Date(base).getUTCDay();
    var offset = (dow + 6) % 7; // 월요일 시작
    var mon = base - offset * 86400000;
    var sun = mon + 6 * 86400000;
    function f(t) { var d = new Date(t); return (d.getUTCMonth() + 1) + '/' + d.getUTCDate(); }
    return f(mon) + ' ~ ' + f(sun);
  }

  /* ---------- 상태 ---------- */
  var storageOK = true;

  function freshState() {
    return {
      version: 1,
      source: 'sample',
      settings: {
        storeName: 'LG유플러스 ○○점',
        manager: '홍길동 매니저',
        phone: '010-0000-0000',
        optout: '수신거부: 매장 문의',
        goal: 85,
        aiKey: '',
        aiModel: 'gemini-3.5-flash-lite',
        showUplus: true,
        showKt: false,
        showSkt: false
      },
      companies: seedCompanies(),
      favorites: [],
      history: [],
      log: [],
      map: { companyId: null, radius: 1000 },
      view: { mode: 1, sub: 'list', hist: 'history' }
    };
  }

  // 샘플 업체에 주변 LG유플러스 지점을 붙여 준다. 업로드·복원된 업체 목록에는 지점 정보가 없다.
  function seedCompanies() {
    return clone(SAMPLE.companies).map(function (c) {
      c.uplus = clone(UPLUS_SAMPLE[c.id] || []);
      return c;
    });
  }

  function normalizeCompany(c, i) {
    var acts = c.activities || {};
    var norm = {
      id: c.id || ('c' + pad2(i + 1)),
      name: String(c.name || '이름 없음'),
      industry: String(c.industry || '미지정'),
      region: String(c.region || ''),
      size: num(c.size, 0),
      team: String(c.team || '미지정'),
      status: /^(정상|주의|미노출)$/.test(c.status) ? c.status : '정상',
      address: String(c.address || ''),
      carrier: /^(KT|SKT|LG유플러스|미확인)$/.test(c.carrier) ? c.carrier : '미확인',
      contractEnd: String(c.contractEnd || ''),
      lines: String(c.lines || ''),
      stage: /^(초기접촉|제안·견적|계약검토|계약완료)$/.test(c.stage) ? c.stage : '초기접촉',
      place: !!c.place,
      localRank: c.localRank == null || c.localRank === '' ? null : num(c.localRank, null),
      blogRank: c.blogRank == null || c.blogRank === '' ? null : num(c.blogRank, null),
      blogTop: num(c.blogTop, 0),
      rankChange: num(c.rankChange, 0),
      isNew: !!c.isNew,
      lat: c.lat == null || c.lat === '' ? null : Number(c.lat),
      lng: c.lng == null || c.lng === '' ? null : Number(c.lng),
      activities: {},
      // LG유플러스 지점: 저장값이 있으면 쓰고, 없으면(이전 저장·샘플) 샘플 지점으로 채운다.
      uplus: (Array.isArray(c.uplus) ? c.uplus : (UPLUS_SAMPLE[c.id] || [])).map(function (x) {
        return {
          name: String((x && x.name) || 'LG유플러스 지점'),
          type: String((x && x.type) || '지점'),
          lat: (x && x.lat != null && x.lat !== '' && isFinite(Number(x.lat))) ? Number(x.lat) : null,
          lng: (x && x.lng != null && x.lng !== '' && isFinite(Number(x.lng))) ? Number(x.lng) : null,
          hours: String((x && x.hours) || ''),
          note: String((x && x.note) || '')
        };
      }),
      // 경쟁매장 좌표는 숫자일 때만 유효값으로 남긴다(없거나 숫자가 아니면 null → 지도에서 건너뜀)
      competitors: Array.isArray(c.competitors) ? c.competitors.map(function (x) {
        return {
          name: String((x && x.name) || '경쟁매장'),
          lat: (x && x.lat != null && x.lat !== '' && isFinite(Number(x.lat))) ? Number(x.lat) : null,
          lng: (x && x.lng != null && x.lng !== '' && isFinite(Number(x.lng))) ? Number(x.lng) : null,
          reviews: num(x && x.reviews, 0),
          rating: num(x && x.rating, 0),
          hours: String((x && x.hours) || ''),
          recent: String((x && x.recent) || '')
        };
      }) : []
    };
    ACTS.forEach(function (a) {
      var oldKey = Object.keys(LEGACY_ACT).filter(function (k) { return LEGACY_ACT[k] === a.key; })[0] || '';
      norm.activities[a.key] = acts[a.key] != null ? !!acts[a.key] : !!(oldKey && acts[oldKey]);
    });
    if (!isFinite(norm.lat)) norm.lat = null;
    if (!isFinite(norm.lng)) norm.lng = null;
    return norm;
  }

  function loadState() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { storageOK = false; }
    if (!raw) return freshState();
    var s;
    try { s = JSON.parse(raw); } catch (e) { return freshState(); }
    if (!s || !Array.isArray(s.companies)) return freshState();
    var fresh = freshState();
    var merged = Object.assign(fresh, s);
    merged.settings = Object.assign(fresh.settings, s.settings || {});
    // 이전 버전의 [경쟁사(KT·SKT) 비교] 값 하나가 저장돼 있으면, 켜져 있던 경우에만 KT·SKT를 모두 켠다.
    if (s.settings && s.settings.showKt === undefined && s.settings.showSkt === undefined) {
      var legacyComp = s.settings.showComp === true;
      merged.settings.showKt = legacyComp;
      merged.settings.showSkt = legacyComp;
    }
    delete merged.settings.showComp;
    merged.map = Object.assign(fresh.map, s.map || {});
    merged.view = Object.assign(fresh.view, s.view || {});
    merged.favorites = Array.isArray(s.favorites) ? s.favorites : [];
    merged.history = Array.isArray(s.history) ? s.history : [];
    merged.log = Array.isArray(s.log) ? s.log : [];
    merged.companies = s.companies.map(normalizeCompany);
    return merged;
  }

  var state = loadState();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) {
      if (storageOK) { storageOK = false; toast('브라우저 저장소를 쓸 수 없어 이번 실행에만 유지됩니다.'); }
    }
  }
  function byId(id) {
    for (var i = 0; i < state.companies.length; i++) if (state.companies[i].id === id) return state.companies[i];
    return null;
  }

  /* ---------- 시계 / 헤더 ---------- */
  function tickClock() {
    setText('kstClock', fmtKstClock(new Date()));
  }
  function renderDataChip() {
    var n = state.companies.length;
    var chip = $('dataChip');
    chip.textContent = state.source === 'sample' ? '샘플 · 업체 ' + n + '곳' : '업체 ' + n + '곳';
    chip.title = state.source === 'sample'
      ? '현재 샘플 업체 목록입니다. 데이터 관리에서 CSV·XLSX 업로드 또는 JSON 복원으로 실제 목록으로 교체하세요.'
      : '업로드·복원된 업체 목록입니다. 데이터 관리에서 백업할 수 있습니다.';
    var banner = $('sampleBanner');
    if (banner) {
      banner.hidden = state.source !== 'sample';
      var bc = $('sampleBannerCount');
      if (bc) bc.textContent = n;
    }
  }

  /* ---------- 모드 전환 ---------- */
  function setMode(m, opts) {
    state.view.mode = m;
    var m1 = m === 1;
    $('mode1').hidden = !m1;
    $('mode2').hidden = m1;
    $('tabMode1').classList.toggle('active', m1);
    $('tabMode2').classList.toggle('active', !m1);
    $('tabMode1').setAttribute('aria-selected', String(m1));
    $('tabMode2').setAttribute('aria-selected', String(!m1));
    $$('.mobile-tabbar button').forEach(function (b) {
      b.classList.toggle('active', num(b.getAttribute('data-mode')) === m);
    });
    if (!m1) renderMode2();
    if (!opts || !opts.silent) save();
    if (!opts || !opts.keepScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setSub(sub) {
    state.view.sub = sub;
    ['list', 'map', 'team', 'data'].forEach(function (k) {
      $('sub' + k.charAt(0).toUpperCase() + k.slice(1)).hidden = k !== sub;
    });
    $$('.sub-tab').forEach(function (b) {
      var on = b.getAttribute('data-sub') === sub;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    if (sub === 'map') renderMap();
    if (sub === 'team') { renderTeams(); renderActivitySelect(); }
    save();
  }

  /* =========================================================================
     모드 ① — UCRM · MMS 도우미
     ========================================================================= */
  var selectedScenarioId = null;
  var selectedTone = 'formal';
  var currentMms = null;

  function scenarioById(id) {
    for (var i = 0; i < SAMPLE.scenarios.length; i++) if (SAMPLE.scenarios[i].id === id) return SAMPLE.scenarios[i];
    return null;
  }

  function genericGuide() {
    return {
      id: 'general', title: '일반 상담', inquiry: '', keywords: [], products: [],
      ucrm: ['고객 문의 내용과 요청 사항 정리', '현재 요금제·약정·결합 상태 확인', '최근 3개월 요금·처리 이력 확인'],
      subscription: ['가입 명의와 요금제', '약정 잔여 기간', '적용 중인 할인·부가서비스'],
      process: ['문의 내용 확인', '확인 결과와 가능한 조치 안내', '대안·조건 비교 제시', '고객 동의 후 처리'],
      guideText: '문의 주신 내용 확인했습니다. 가입 정보를 확인한 뒤 가능한 조치와 조건을 비교해 자세히 안내드리겠습니다.',
      cautions: ['개인정보를 화면에 입력·저장하지 않기', '최종 요금·조건은 가입 정보 확인 후 확정 안내'],
      targets: []
    };
  }

  function matchScenario(text) {
    var q = String(text || '');
    if (!q.trim()) return null;
    var best = null, bestScore = 0;
    SAMPLE.scenarios.forEach(function (g) {
      var score = 0;
      g.keywords.forEach(function (k) { if (q.indexOf(k) !== -1) score += 1; });
      if (score > bestScore) { bestScore = score; best = g; }
    });
    return bestScore > 0 ? best : null;
  }

  function renderScenarios() {
    var row = $('scenarioRow');
    row.innerHTML = SAMPLE.scenarios.map(function (g) {
      return '<button type="button" class="scenario-btn' + (g.id === selectedScenarioId ? ' active' : '') +
        '" data-scenario="' + esc(g.id) + '" aria-pressed="' + (g.id === selectedScenarioId) + '">' + esc(g.title) + '</button>';
    }).join('');
  }

  function selectScenario(id, fillInquiry) {
    selectedScenarioId = id;
    var g = scenarioById(id) || genericGuide();
    if (fillInquiry) $('inquiryInput').value = g.inquiry || '';
    $('matchNote').hidden = true;
    renderScenarios();
    renderGuideCard(g);
    // 시나리오의 첫 상품을 자동 선택 (상품이 비어 있을 때)
    if (g.products && g.products.length && !$('productSelect').value && !$('cpName').value.trim()) {
      var p = SAMPLE.products.filter(function (x) { return x.name === g.products[0]; })[0];
      if (p) $('productSelect').value = p.id;
    }
  }

  function renderGuideCard(g) {
    var card = $('guideCard');
    function ul(items) {
      if (!items || !items.length) return '<p class="muted">해당 없음</p>';
      return '<ul>' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    }
    var html = '<h3>' + esc(g.title) + ' 가이드</h3>';
    html += '<h3>UCRM 확인 항목</h3>' + ul(g.ucrm);
    html += '<h3>처리 순서</h3><ol>' + (g.process || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>';
    html += '<h3>가입 정보 확인</h3>' + ul(g.subscription);
    if (g.products && g.products.length) {
      html += '<h3>적용 가능 상품</h3><div class="guide-products">' +
        g.products.map(function (p) { return '<span class="chip chip-pink">' + esc(p) + '</span>'; }).join('') + '</div>';
    }
    html += '<h3>안내 문구</h3><p>' + esc(g.guideText) + '</p>';
    if (g.targets && g.targets.length) {
      html += '<h3>공략 대상 조건</h3>';
      g.targets.forEach(function (t, i) {
        html += '<div class="target-badges"><span class="target-badge">' + (i + 1) + '순위 · ' + esc(t.label) + '</span></div>' +
          '<p class="target-point">' + esc(t.point) + '</p>';
      });
    }
    html += '<h3>유의 사항</h3>' + ul(g.cautions);
    card.innerHTML = html;
    card.hidden = false;
  }

  function renderProducts() {
    var sel = $('productSelect');
    sel.innerHTML = '<option value="">상품을 선택하세요</option>' +
      SAMPLE.products.map(function (p) {
        return '<option value="' + esc(p.id) + '">' + esc(p.name) + (p.price ? ' · ' + esc(p.price) : '') + '</option>';
      }).join('');
  }

  function currentProduct() {
    var custom = $('cpName').value.trim();
    if (custom) {
      return {
        custom: true,
        name: custom,
        price: $('cpPrice').value.trim(),
        benefit: $('cpBenefit').value.trim(),
        conditions: $('cpConditions').value.trim()
      };
    }
    var id = $('productSelect').value;
    if (!id) return null;
    for (var i = 0; i < SAMPLE.products.length; i++) if (SAMPLE.products[i].id === id) return SAMPLE.products[i];
    return null;
  }

  /* EUC-KR 기준 바이트: ASCII 1바이트, 그 외 2바이트 (이모지 등 서로게이트는 2바이트로 계산하고 경고) */
  function mmsBytes(s) {
    var b = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c < 0x80) b += 1;
      else if (c >= 0xD800 && c <= 0xDBFF) { b += 2; i++; }
      else b += 2;
    }
    return b;
  }
  function hasSurrogate(s) {
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c >= 0xD800 && c <= 0xDBFF) return true;
    }
    return false;
  }

  function buildMms(product, guide, tone) {
    var st = state.settings;
    var store = (st.storeName || 'LG유플러스 매장').trim();
    var manager = (st.manager || '담당자').trim();
    var phone = (st.phone || '').trim();
    var optout = (st.optout || '').trim();
    var name = product ? product.name : 'LG유플러스 상품';
    var price = product && product.price ? product.price : '';
    var benefit = product && product.benefit ? product.benefit : '';
    var conditions = product && product.conditions ? product.conditions : '';
    var target = '';
    if (guide && guide.targets && guide.targets.length) target = guide.targets[0].label;
    if (product && product.conditions) target = target ? target + ' · ' + product.conditions : product.conditions;
    var guideText = guide ? guide.guideText : '';
    var sign = '\n\n담당: ' + manager + (phone ? '\n문의: ' + phone : '') + (optout ? '\n' + optout : '');

    var body;
    if (tone === 'concise') {
      body = '[' + store + '] ' + name + (price ? ' · ' + price : '') + ' 안내드립니다. ' +
        (benefit ? benefit + '. ' : '') +
        (target ? '대상: ' + target + '. ' : '') +
        '문의 ' + (phone || manager) + '. ' + optout;
    } else if (tone === 'guide') {
      body = '[' + store + ']\n' + name + ' 안내드립니다.\n\n' +
        (price ? '▶ 요금: ' + price + '\n' : '') +
        (benefit ? '▶ 혜택: ' + benefit + '\n' : '') +
        (target ? '▶ 대상: ' + target + '\n' : '') +
        (guideText ? '\n' + guideText + '\n' : '') +
        '\n궁금하신 점은 아래 연락처로 문의해 주세요.' + sign;
    } else {
      body = '[' + store + ']\n안녕하세요, 고객님. ' + store + '입니다.\n\n' +
        withJosa(name + (price ? ' · ' + price : ''), '을', '를') + ' 안내드립니다.\n' +
        (benefit ? '· 혜택: ' + benefit + '\n' : '') +
        (target ? '· 대상 조건: ' + target + '\n' : '') +
        (guideText ? '\n' + guideText + '\n' : '') +
        '\n자세한 상담은 아래 연락처로 연락 주시면 친절히 안내드리겠습니다.' + sign;
    }
    return { text: body, chars: body.length, bytes: mmsBytes(body), tone: tone, usedAi: false };
  }

  function toneLabel(t) { return TONES[t] || t; }

  function showMms(result) {
    currentMms = result;
    $('mmsResult').hidden = false;
    $('mmsFrom').textContent = state.settings.storeName || 'LG유플러스 매장';
    $('mmsText').textContent = result.text;
    var bytes = result.bytes;
    setText('mmsLength', result.chars + '자 · ' + bytes.toLocaleString('ko-KR') + '바이트');
    var kind = $('mmsKind');
    var warn = $('mmsWarn');
    var msgs = [];
    if (bytes > 2000) {
      kind.textContent = '2,000바이트 초과';
      kind.className = 'chip chip-red';
      msgs.push('장문(MMS) 2,000바이트를 초과했습니다. 복사·저장을 막았으니 문구를 줄여 주세요.');
    } else if (bytes > 90) {
      kind.textContent = '장문(MMS)';
      kind.className = 'chip chip-amber';
    } else {
      kind.textContent = '단문(SMS)';
      kind.className = 'chip chip-green';
    }
    if (hasSurrogate(result.text)) msgs.push('이모지 등 EUC-KR에 없는 문자가 있습니다. 발송 시 깨질 수 있으니 빼고 보내세요.');
    warn.hidden = msgs.length === 0;
    warn.textContent = msgs.join(' ');
    $('mmsAi').hidden = !result.usedAi;
    $('copyMsg').hidden = true;
  }

  function addHistory(result) {
    if (result.bytes > 2000) return; // 2,000바이트 초과 문구는 이력에도 남기지 않는다(복사 우회 차단)
    state.history.unshift({
      id: 'h' + Date.now(),
      text: result.text,
      chars: result.chars,
      bytes: result.bytes,
      tone: result.tone,
      scenario: selectedScenarioId,
      createdAt: new Date().toISOString()
    });
    state.history = state.history.slice(0, 30);
    save();
    renderHistory();
  }

  function renderHistory() {
    var ul = $('mmsHistory');
    if (!state.history.length) { ul.innerHTML = '<li class="muted">아직 생성한 문구가 없습니다.</li>'; return; }
    ul.innerHTML = state.history.map(function (h, i) {
      return '<li><div class="hist-text">' + esc(h.text) + '</div>' +
        '<div class="hist-meta">' + esc(fmtKstShort(h.createdAt)) + ' · ' + h.chars + '자 · ' + h.bytes + '바이트 · ' + esc(toneLabel(h.tone)) + '</div>' +
        '<div class="hist-actions"><button type="button" class="mini-btn" data-load-hist="' + i + '">불러오기</button>' +
        '<button type="button" class="mini-btn" data-copy-hist="' + i + '">복사</button></div></li>';
    }).join('');
  }

  function renderFavorites() {
    var ul = $('mmsFavorites');
    if (!state.favorites.length) { ul.innerHTML = '<li class="muted">즐겨찾기가 없습니다. 문구를 만든 뒤 [즐겨찾기 저장]을 누르세요.</li>'; return; }
    ul.innerHTML = state.favorites.map(function (f, i) {
      return '<li><div class="hist-text">' + esc(f.text) + '</div>' +
        '<div class="hist-meta">' + esc(f.label) + ' · ' + esc(fmtKstShort(f.createdAt)) + '</div>' +
        '<div class="hist-actions"><button type="button" class="mini-btn" data-copy-fav="' + i + '">복사</button>' +
        '<button type="button" class="mini-btn" data-load-fav="' + i + '">불러오기</button>' +
        '<button type="button" class="mini-btn danger" data-del-fav="' + i + '">삭제</button></div></li>';
    }).join('');
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    if (!ok) throw new Error('복사에 실패했습니다. 문구를 직접 선택해 복사해 주세요.');
  }

  function buildAiPrompt(result, guide, product) {
    var st = state.settings;
    return [
      '너는 LG유플러스 매장 상담원이 고객에게 보낼 문자(MMS) 문구를 쓴다.',
      '아래 정보만 사용하고, 없는 혜택·금액·수치를 만들지 마라.',
      '고객 개인정보를 넣지 마라. 광고성 과장 표현을 쓰지 마라.',
      '톤: ' + toneLabel(result.tone) + ' (정중형=정중한 여러 문장, 간결형=짧은 한 덩어리, 안내형=항목형 안내).',
      '분량: 120~400자. 마지막에 담당자·연락처·수신거부 안내를 포함한다.',
      '출력은 문자 본문만, 따옴표나 설명 없이.',
      '',
      '[매장] ' + (st.storeName || '') + ' / 담당 ' + (st.manager || '') + ' / 연락 ' + (st.phone || '') + ' / ' + (st.optout || ''),
      '[상품] ' + (product ? product.name : '-') + ' / 요금 ' + (product && product.price ? product.price : '-'),
      '[혜택] ' + (product && product.benefit ? product.benefit : '-'),
      '[대상 조건] ' + (guide && guide.targets && guide.targets.length ? guide.targets[0].label : (product && product.conditions ? product.conditions : '-')),
      '[안내 내용] ' + (guide ? guide.guideText : '-'),
      '',
      '[규칙 기반 초안]',
      result.text
    ].join('\n');
  }

  /* AI 키 보관: 평문 저장 금지.
     - 키는 메모리에만 평문으로 두고, localStorage에는 난독화(obf1:) 형태로만 저장한다.
       (난독화이지 암호화가 아니므로, 공용 PC에서는 사용 후 [키 삭제]를 누르는 것이 안전하다.)
     - JSON 백업에는 키를 아예 포함하지 않는다.
     - 구버전 평문 저장값이 있으면 처음 읽을 때 난독화 형태로 마이그레이션한다. */
  var KEY_SALT = 'lgu-plan1-ai';
  var sessionAiKey = '';
  function obfuscateKey(k) {
    var x = '';
    for (var i = 0; i < k.length; i++) x += String.fromCharCode(k.charCodeAt(i) ^ KEY_SALT.charCodeAt(i % KEY_SALT.length));
    return 'obf1:' + btoa(x);
  }
  function deobfuscateKey(s) {
    if (!s || s.indexOf('obf1:') !== 0) return '';
    try {
      var raw = atob(s.slice(5));
      var out = '';
      for (var i = 0; i < raw.length; i++) out += String.fromCharCode(raw.charCodeAt(i) ^ KEY_SALT.charCodeAt(i % KEY_SALT.length));
      return out;
    } catch (e) { return ''; }
  }
  function getAiKey() {
    if (sessionAiKey) return sessionAiKey;
    var stored = (state.settings.aiKey || '').trim();
    if (!stored) return '';
    if (stored.indexOf('obf1:') === 0) {
      var dec = deobfuscateKey(stored);
      if (dec) sessionAiKey = dec;
      return dec;
    }
    // 구버전 평문 저장값: 메모리로 옮기고 난독화 형태로 다시 저장한다.
    sessionAiKey = stored;
    state.settings.aiKey = obfuscateKey(stored);
    save();
    return stored;
  }

  function aiGenerate(prompt) {
    var key = getAiKey();
    if (!key) return Promise.resolve(null);
    var model = (state.settings.aiModel || 'gemini-3.5-flash-lite').trim();
    var url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.5, maxOutputTokens: 700 }
      })
    }).then(function (res) {
      if (!res.ok) throw new Error('AI 응답 오류 (' + res.status + ')');
      return res.json();
    }).then(function (data) {
      var cand = data.candidates && data.candidates[0];
      var text = cand && cand.content && cand.content.parts
        ? cand.content.parts.map(function (p) { return p.text || ''; }).join('').trim() : '';
      if (!text) throw new Error('AI 응답이 비어 있습니다');
      return text.replace(/^["'`]+|["'`]+$/g, '').trim();
    });
  }

  function generateMms(opts) {
    opts = opts || {};
    var inquiry = $('inquiryInput').value.trim();
    var guide = selectedScenarioId ? scenarioById(selectedScenarioId) : null;
    if (inquiry) {
      var m = matchScenario(inquiry);
      if (m && (!guide || m.id !== guide.id)) {
        selectedScenarioId = m.id;
        guide = m;
        renderScenarios();
        renderGuideCard(m);
        var note = $('matchNote');
        note.textContent = '문의 내용으로 「' + m.title + '」 가이드를 선택했습니다.';
        note.hidden = false;
      } else if (!guide) {
        guide = genericGuide();
        var note2 = $('matchNote');
        note2.textContent = '일치하는 시나리오를 찾지 못해 일반 상담 가이드로 안내합니다. 시나리오를 직접 고르면 더 정확합니다.';
        note2.hidden = false;
        renderGuideCard(guide);
      }
      if (!currentProduct() && guide.products && guide.products.length) {
        var p0 = SAMPLE.products.filter(function (x) { return x.name === guide.products[0]; })[0];
        if (p0) $('productSelect').value = p0.id;
      }
    }
    if (!guide) guide = genericGuide();
    var product = currentProduct();
    if (!product) {
      toast('상품을 선택하거나 상품을 직접 입력해 주세요.');
      $('productSelect').focus();
      return Promise.resolve(null);
    }
    var result = buildMms(product, guide, selectedTone);
    showMms(result);
    addHistory(result);

    if (!getAiKey()) return Promise.resolve(result);
    var btn = opts.btn || $('generateBtn');
    var old = btn.textContent;
    btn.disabled = true; btn.textContent = 'AI 생성 중…';
    return aiGenerate(buildAiPrompt(result, guide, product)).then(function (text) {
      btn.disabled = false; btn.textContent = old;
      if (!text) return result;
      var ai = { text: text, chars: text.length, bytes: mmsBytes(text), tone: selectedTone, usedAi: true };
      showMms(ai);
      if (ai.bytes <= 2000) {
        if (state.history[0] && state.history[0].text === result.text) {
          state.history[0] = {
            id: 'h' + Date.now(), text: ai.text, chars: ai.chars, bytes: ai.bytes,
            tone: ai.tone, scenario: selectedScenarioId, createdAt: new Date().toISOString()
          };
        } else {
          addHistory(ai);
        }
        save(); renderHistory();
      }
      return ai;
    }).catch(function () {
      btn.disabled = false; btn.textContent = old;
      toast('AI 호출에 실패해 규칙 기반 문구로 표시했습니다.');
      return result;
    });
  }

  function renderPriceBook() {
    var box = $('priceBookBody');
    if (!box) return;
    box.innerHTML = SAMPLE.products.map(function (p) {
      return '<button type="button" class="price-row" data-pid="' + esc(p.id) + '"><b>' + esc(p.name) + '</b>' +
        '<span class="p">' + esc(p.price || '') + '</span><small>' + esc(p.benefit || '') + (p.conditions ? ' · ' + esc(p.conditions) : '') + '</small></button>';
    }).join('');
  }

  function initMode1() {
    renderProducts();
    renderPriceBook();
    renderScenarios();
    $('productSelect').value = SAMPLE.products[0].id;
    renderHistory();
    renderFavorites();

    renderGuideCard(genericGuide());
    $('guideCard').hidden = true;

    // 매장 정보 바인딩
    var map = { stName: 'storeName', stManager: 'manager', stPhone: 'phone', stOptout: 'optout' };
    Object.keys(map).forEach(function (id) {
      var input = $(id);
      input.value = state.settings[map[id]] || '';
      input.addEventListener('input', function () {
        state.settings[map[id]] = input.value;
        save();
        if (currentMms) {
          var g = selectedScenarioId ? scenarioById(selectedScenarioId) : genericGuide();
          var p = currentProduct();
          if (p) showMms(buildMms(p, g, selectedTone));
        }
      });
    });

    // AI 설정
    $('aiKey').value = getAiKey();
    $('aiModel').value = state.settings.aiModel || 'gemini-3.5-flash-lite';
    function renderAiState() {
      setText('aiState', getAiKey() ? 'AI 사용 중 · 실패 시 규칙 기반으로 자동 전환' : '규칙 기반으로 동작 중');
    }
    renderAiState();
    $('aiSaveBtn').addEventListener('click', function () {
      var k = $('aiKey').value.trim();
      sessionAiKey = k;
      state.settings.aiKey = k ? obfuscateKey(k) : '';
      state.settings.aiModel = $('aiModel').value.trim() || 'gemini-3.5-flash-lite';
      save(); renderAiState();
      toast(k ? 'AI 키를 저장했습니다.' : '키가 비어 있어 규칙 기반으로 동작합니다.');
    });
    $('aiClearBtn').addEventListener('click', function () {
      sessionAiKey = '';
      state.settings.aiKey = '';
      $('aiKey').value = '';
      save(); renderAiState();
      toast('AI 키를 삭제했습니다.');
    });

    // 시나리오 · 톤
    $('scenarioRow').addEventListener('click', function (e) {
      var b = e.target.closest('[data-scenario]');
      if (!b) return;
      selectScenario(b.getAttribute('data-scenario'), true);
    });
    $('toneRow').addEventListener('click', function (e) {
      var b = e.target.closest('[data-tone]');
      if (!b) return;
      selectedTone = b.getAttribute('data-tone');
      $$('#toneRow .tone-btn').forEach(function (x) {
        var on = x === b;
        x.classList.toggle('active', on);
        x.setAttribute('aria-pressed', String(on));
      });
      if (currentMms) {
        var p = currentProduct();
        if (p) {
          var g = selectedScenarioId ? scenarioById(selectedScenarioId) : genericGuide();
          showMms(buildMms(p, g, selectedTone));
        }
      }
    });

    $('productSelect').addEventListener('change', function () {
      if (this.value) {
        ['cpName', 'cpPrice', 'cpBenefit', 'cpConditions'].forEach(function (id) { $(id).value = ''; });
      }
    });
    $('priceBookBody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-pid]');
      if (!b) return;
      var id = b.getAttribute('data-pid');
      $('productSelect').value = id;
      ['cpName', 'cpPrice', 'cpBenefit', 'cpConditions'].forEach(function (x) { $(x).value = ''; });
      generateMms({ btn: $('generateBtn') });
    });
    $('guideBtn').addEventListener('click', function () { generateMms({ btn: $('guideBtn') }); });
    $('generateBtn').addEventListener('click', function () { generateMms({ btn: $('generateBtn') }); });
    $('regenBtn').addEventListener('click', function () { generateMms({ btn: $('regenBtn') }); });
    $('clearBtn').addEventListener('click', function () {
      $('inquiryInput').value = '';
      $('matchNote').hidden = true;
      $('productSelect').value = SAMPLE.products[0].id;
    });

    $('copyBtn').addEventListener('click', function () {
      if (!currentMms) return;
      if (currentMms.bytes > 2000) { toast('2,000바이트를 초과해 복사할 수 없습니다. 문구를 줄여 주세요.'); return; }
      copyText(currentMms.text).then(function () {
        $('copyMsg').hidden = false;
        setTimeout(function () { $('copyMsg').hidden = true; }, 2200);
        toast('문구를 복사했습니다. 문자 앱에 붙여넣으세요.');
      }).catch(function (err) { toast(err.message); });
    });

    $('favBtn').addEventListener('click', function () {
      if (!currentMms) { toast('먼저 문구를 생성해 주세요.'); return; }
      if (currentMms.bytes > 2000) { toast('2,000바이트를 초과한 문구는 저장할 수 없습니다.'); return; }
      var label = (selectedScenarioId ? (scenarioById(selectedScenarioId) || {}).title : '직접 입력') + ' · ' + toneLabel(currentMms.tone) + ' · ' + currentMms.chars + '자';
      state.favorites.unshift({ id: 'f' + Date.now(), label: label, text: currentMms.text, createdAt: new Date().toISOString() });
      state.favorites = state.favorites.slice(0, 50);
      save(); renderFavorites();
      toast('즐겨찾기에 저장했습니다.');
    });

    // 이력/즐겨찾기 탭
    $$('.hist-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var kind = tab.getAttribute('data-hist');
        $$('.hist-tab').forEach(function (t) {
          var on = t === tab;
          t.classList.toggle('active', on);
          t.setAttribute('aria-selected', String(on));
        });
        $('mmsHistory').hidden = kind !== 'history';
        $('mmsFavorites').hidden = kind !== 'favorites';
      });
    });

    $('mmsHistory').addEventListener('click', function (e) {
      var load = e.target.closest('[data-load-hist]');
      var cp = e.target.closest('[data-copy-hist]');
      if (load) {
        var h = state.history[num(load.getAttribute('data-load-hist'))];
        if (h) showMms({ text: h.text, chars: h.chars, bytes: h.bytes, tone: h.tone, usedAi: false });
      }
      if (cp) {
        var h2 = state.history[num(cp.getAttribute('data-copy-hist'))];
        if (!h2) return;
        var hb = h2.bytes != null ? h2.bytes : mmsBytes(h2.text);
        if (hb > 2000) { toast('2,000바이트를 초과한 문구는 복사할 수 없습니다.'); return; }
        copyText(h2.text).then(function () { toast('이력 문구를 복사했습니다.'); }).catch(function (err) { toast(err.message); });
      }
    });
    $('mmsFavorites').addEventListener('click', function (e) {
      var cp = e.target.closest('[data-copy-fav]');
      var load = e.target.closest('[data-load-fav]');
      var del = e.target.closest('[data-del-fav]');
      if (cp) {
        var f = state.favorites[num(cp.getAttribute('data-copy-fav'))];
        if (!f) return;
        if (mmsBytes(f.text) > 2000) { toast('2,000바이트를 초과한 문구는 복사할 수 없습니다.'); return; }
        copyText(f.text).then(function () { toast('즐겨찾기 문구를 복사했습니다.'); }).catch(function (err) { toast(err.message); });
      }
      if (load) {
        var f2 = state.favorites[num(load.getAttribute('data-load-fav'))];
        if (f2) showMms({ text: f2.text, chars: f2.text.length, bytes: mmsBytes(f2.text), tone: 'formal', usedAi: false });
      }
      if (del) {
        state.favorites.splice(num(del.getAttribute('data-del-fav')), 1);
        save(); renderFavorites();
        toast('즐겨찾기에서 삭제했습니다.');
      }
    });
  }

  /* =========================================================================
     모드 ② — 법인 SEG 대시보드
     ========================================================================= */
  function activityStats(list) {
    var done = 0;
    list.forEach(function (c) { ACTS.forEach(function (a) { if (c.activities[a.key]) done += 1; }); });
    return { done: done, possible: list.length * ACTS.length };
  }
  function rateOf(done, possible) { return possible ? Math.round(done / possible * 100) : 0; }

  function renderKpis() {
    var list = state.companies;
    var st = activityStats(list);
    var rate = rateOf(st.done, st.possible);
    var goal = num(state.settings.goal, 85);
    setText('kpiTotal', list.length + '곳');
    var byStatus = { '정상': 0, '주의': 0, '미노출': 0 };
    list.forEach(function (c) { if (byStatus[c.status] != null) byStatus[c.status] += 1; });
    setText('kpiTotalNote', '정상 ' + byStatus['정상'] + ' · 주의 ' + byStatus['주의'] + ' · 미노출 ' + byStatus['미노출']);
    setText('kpiDone', st.done + '건');
    setText('kpiDoneNote', st.done + ' / ' + st.possible + '건 (활동 5종 × 업체)');
    setText('kpiRate', rate + '%');

    var diff = goal - rate;
    var goalEl = $('kpiGoalDiff');
    if (diff > 0) {
      goalEl.textContent = '목표까지 ' + Math.round(diff) + '%p';
      goalEl.className = 'bad';
    } else if (diff < 0) {
      goalEl.textContent = '목표 초과 +' + Math.abs(Math.round(diff)) + '%p';
      goalEl.className = 'over';
    } else {
      goalEl.textContent = '목표 달성';
      goalEl.className = 'good';
    }
    setText('kpiGoalLabel', '주간 목표(' + goal + '%) 대비');
    setText('kpiGoalNote', diff > 0 ? '남은 활동을 체크하면 올라갑니다' : '이번 주 목표를 채웠습니다');
    setText('kpiNew', list.filter(function (c) { return c.isNew; }).length + '곳');
    setText('periodNote', '이번 주 ' + weekRange() + ' 기준 · ' + fmtKstClock(new Date()));
    $('goalInput').value = goal;
  }

  function filteredCompanies() {
    var q = $('companySearch').value.trim().toLowerCase();
    var status = $('statusFilter').value;
    var team = $('teamFilter').value;
    return state.companies.filter(function (c) {
      if (status && c.status !== status) return false;
      if (team && c.team !== team) return false;
      if (q && (c.name + ' ' + c.region + ' ' + c.industry + ' ' + c.team + ' ' + (c.address || '') + ' ' + (c.carrier || '') + ' ' + (c.stage || '')).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
  }

  function statusPill(s) {
    var cls = s === '정상' ? 'ok' : (s === '주의' ? 'warn' : 'no');
    return '<span class="pill ' + cls + '">' + esc(s) + '</span>';
  }
  function rankChangeHtml(v) {
    if (v > 0) return '<span style="color:var(--green);font-weight:800">▲ ' + v + '</span>';
    if (v < 0) return '<span style="color:var(--red);font-weight:800">▼ ' + Math.abs(v) + '</span>';
    return '<span class="muted">—</span>';
  }

  function carrierCell(c) {
    if (!c.carrier || c.carrier === '미확인') return '<span class="muted">미확인</span>';
    var cls = c.carrier === 'LG유플러스' ? 'pill ok' : 'pill soft';
    return '<span class="' + cls + '">' + esc(c.carrier) + '</span>';
  }
  function contractCell(c) {
    var t = String(c.contractEnd || '').trim();
    if (!t) return '<span class="muted">–</span>';
    var soon = /만료임박|^\d{4}-(0?[1-9]|1[0-2])$/.test(t) && /^2026-(0[1-9]|1[0-2])$/.test(t);
    return soon ? '<span class="pill warn">' + esc(t) + '</span>' : esc(t);
  }
  function stageCell(c) {
    var s = c.stage || '초기접촉';
    var cls = s === '계약완료' ? 'ok' : (s === '계약검토' ? 'warn' : 'no');
    return '<span class="pill ' + cls + '">' + esc(s) + '</span>';
  }

  function renderList() {
    var rows = filteredCompanies();
    var tb = $('companyTbody');
    tb.innerHTML = rows.map(function (c) {
      var done = ACTS.filter(function (a) { return c.activities[a.key]; }).length;
      var actCls = done === 5 ? 'ok' : (done >= 3 ? 'warn' : 'no');
      return '<tr>' +
        '<td><span class="name">' + esc(c.name) + '</span>' + (c.isNew ? ' <span class="pill new">신규</span>' : '') + '</td>' +
        '<td>' + esc(c.industry) + '<span class="sub">' + esc(c.region) + '</span></td>' +
        '<td>' + (c.size ? c.size + '인' : '–') + '</td>' +
        '<td>' + esc(c.team) + '</td>' +
        '<td>' + statusPill(c.status) + '</td>' +
        '<td>' + carrierCell(c) + '</td>' +
        '<td>' + contractCell(c) + '</td>' +
        '<td>' + (c.lines ? esc(c.lines) : '<span class="muted">–</span>') + '</td>' +
        '<td>' + stageCell(c) + '</td>' +
        '<td><span class="pill ' + actCls + '">' + done + ' / 5</span></td>' +
        '</tr>';
    }).join('') || '<tr><td colspan="10" class="muted">조건에 맞는 업체가 없습니다.</td></tr>';

    $('companyCards').innerHTML = rows.map(function (c) {
      var done = ACTS.filter(function (a) { return c.activities[a.key]; }).length;
      return '<article class="cc"><div class="cc-top"><div><b>' + esc(c.name) + '</b>' + (c.isNew ? ' <span class="pill new">신규</span>' : '') +
        '<div class="cc-meta">' + esc(c.industry) + ' · ' + esc(c.region) + (c.size ? ' · ' + c.size + '인' : '') + ' · ' + esc(c.team) + '</div></div>' +
        '<div>' + statusPill(c.status) + '</div></div>' +
        '<div class="cc-stats"><span>' + (c.carrier || '미확인') + '</span>' +
        '<span>약정 ' + (c.contractEnd || '–') + '</span>' +
        '<span>' + (c.lines || '회선 –') + '</span>' +
        '<span>' + (c.stage || '초기접촉') + '</span></div>' +
        '<div class="cc-addr">' + esc(c.address || '주소 미입력') + '</div>' +
        '<div class="cc-act">' + ACTS.map(function (a) {
          return '<span class="' + (c.activities[a.key] ? 'dot-on' : 'dot-off') + '">' + esc(a.label) + '</span>';
        }).join('') + '</div>' +
        '<div class="cc-meta" style="margin-top:6px">영업활동 ' + done + '/5 완료</div></article>';
    }).join('') || '<p class="muted">조건에 맞는 업체가 없습니다.</p>';

    setText('listCount', rows.length + '개 업체 표시 · 전체 ' + state.companies.length + '개');
  }

  function renderFilters() {
    var teams = [];
    state.companies.forEach(function (c) { if (teams.indexOf(c.team) === -1) teams.push(c.team); });
    var sel = $('teamFilter');
    var cur = sel.value;
    sel.innerHTML = '<option value="">팀 전체</option>' + teams.map(function (t) {
      return '<option' + (t === cur ? ' selected' : '') + '>' + esc(t) + '</option>';
    }).join('');
  }

  /* ---------- 지도 ---------- */
  function haversine(a, b) {
    var R = 6371000, p = Math.PI / 180;
    var dLat = (b.lat - a.lat) * p, dLng = (b.lng - a.lng) * p;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * p) * Math.cos(b.lat * p) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function mapCompany() {
    var id = state.map.companyId;
    var c = id ? byId(id) : null;
    return c || state.companies[0] || null;
  }

  // 지도 확대·축소: 팬(드래그 이동)은 지원하지 않는다. 버튼만 일관되게 동작한다.
  var mapZoom = 1;
  function applyMapZoom(box) {
    var svgEl = box.querySelector('svg');
    if (!svgEl) return;
    svgEl.style.transform = 'scale(' + mapZoom.toFixed(2) + ')';
    svgEl.style.transformOrigin = 'center center';
  }

  /* 지도 표시 규칙
     - 우리 매장(기준점)은 항상 그린다.
     - 통신사마다 토글을 따로 둔다: [LG유플러스](기본 ON) · [KT](기본 OFF) · [SKT](기본 OFF).
       켠 통신사의 지점만 지도·목록·요약에 나타난다.
     - 경쟁매장 데이터에는 브랜드 열이 없으므로 이름(또는 brand·carrier 값)으로 통신사를 가른다.
       KT·SKT·LG유플러스 어느 쪽도 아닌 매장(알뜰폰 등)은 이 탭의 비교 대상이 아니어서 그리지 않는다. */
  var COMP_CARRIERS = [
  // 통신사 색은 styles.css의 변수에서 온다 — KT=녹색, SKT=파랑, LG유플러스=마젠타. 밝은/어두운 화면이 같은 이름으로 바뀐다.
    { key: 'KT', label: 'KT', setting: 'showKt', color: 'var(--carrier-kt)', soft: 'var(--carrier-kt-soft)' },
    { key: 'SKT', label: 'SKT', setting: 'showSkt', color: 'var(--carrier-skt)', soft: 'var(--carrier-skt-soft)' }
  ];
  // 이름·브랜드 값으로 통신사를 가른다. 'SKT' 안에 'KT'가 들어 있어 SKT를 먼저 본다.
  function carrierOf(store) {
    var up = (String((store && (store.brand || store.carrier)) || '') + ' ' + String((store && store.name) || '')).toUpperCase();
    if (/SKT|SK\s*텔레콤/.test(up)) return 'SKT';
    if (/KT/.test(up)) return 'KT';
    if (/LG|U\+|유플러스/.test(up)) return 'LGU';
    return 'ETC';
  }
  function carrierMeta(key) {
    for (var i = 0; i < COMP_CARRIERS.length; i++) if (COMP_CARRIERS[i].key === key) return COMP_CARRIERS[i];
    return null;
  }
  function showBranches() { return state.settings.showUplus !== false; }
  function showCarrier(key) {
    var m = carrierMeta(key);
    return m ? state.settings[m.setting] === true : false;
  }
  function setCarrier(key, on) {
    var m = carrierMeta(key);
    if (m) state.settings[m.setting] = !!on;
  }
  function onCarriers() {
    return COMP_CARRIERS.filter(function (m) { return showCarrier(m.key); });
  }
  function branchList(company) {
    return (company.uplus || []).filter(function (b) { return b.lat != null && b.lng != null; });
  }
  // 통신사별 경쟁매장. 원본 배열의 인덱스를 그대로 들고 다녀 핀·카드 선택이 어긋나지 않게 한다.
  function carrierStores(company, key) {
    return (company.competitors || []).map(function (c, i) { return { c: c, i: i, carrier: carrierOf(c) }; })
      .filter(function (x) { return x.carrier === key; });
  }
  function visibleComps(company) {
    var out = [];
    onCarriers().forEach(function (m) {
      carrierStores(company, m.key).forEach(function (x) { out.push(x); });
    });
    return out;
  }
  function currentSel() {
    var s = state.map.sel;
    if (s == null) return null;
    if (typeof s === 'number') return { kind: 'comp', idx: s }; // 이전 버전 저장값
    return (s.kind === 'uplus' || s.kind === 'comp') ? s : null;
  }
  function radiusLabel(radius) { return radius < 1000 ? radius + 'm' : (radius / 1000) + 'km'; }

  function drawMap(company, radius, sel) {
    var box = $('mapContainer');
    if (!company) { box.innerHTML = '<p class="muted" style="padding:16px">업체가 없습니다.</p>'; return; }
    if (company.lat == null || company.lng == null) {
      box.innerHTML = '<div style="padding:18px"><p class="muted" style="margin:0">이 업체는 좌표가 없어 지도를 표시할 수 없습니다. 엑셀 업로드 시 <b>위도·경도</b> 열을 채우면 지도가 표시됩니다.</p></div>';
      return;
    }
    var branches = showBranches() ? branchList(company) : [];
    var comps = visibleComps(company);
    // 좌표가 없는 매장은 지도에 그릴 수 없어 건너뛴다(원본 인덱스는 유지해 핀·카드 선택이 어긋나지 않게 한다).
    var validComps = comps.filter(function (x) { return x.c.lat != null && x.c.lng != null; });
    // viewBox를 컨테이너 픽셀 크기에 맞춰 글자·핀이 화면에서 실제 크기로 보이게 한다.
    var W = Math.max(320, Math.round(box.clientWidth || 900));
    var H = Math.max(260, Math.round(box.clientHeight || 400));
    var PAD = W < 560 ? 38 : 58;
    // 화면에 맞출 범위 = 반경 안쪽(약간 여유) 지점 + 반경 원. 반경 밖 지점은 그리되 화면 밖으로 나간다.
    var cosLat = Math.cos(company.lat * Math.PI / 180) || 1;
    var rLat = radius / 111320;
    var rLng = radius / (111320 * cosLat);
    var near = branches.concat(validComps.map(function (x) { return x.c; }))
      .filter(function (p) { return haversine(company, p) <= radius * 1.12; });
    var xs = [company.lng * cosLat], ys = [company.lat];
    near.forEach(function (p) { xs.push(p.lng * cosLat); ys.push(p.lat); });
    xs.push((company.lng - rLng) * cosLat, (company.lng + rLng) * cosLat);
    ys.push(company.lat - rLat, company.lat + rLat);
    var minX = Math.min.apply(null, xs), maxX = Math.max.apply(null, xs);
    var minY = Math.min.apply(null, ys), maxY = Math.max.apply(null, ys);
    // 너무 확대되지 않게 최소 범위(약 1.2km)를 두고, 가로·세로 축척을 같게 해 거리와 반경 원이 어긋나지 않게 한다.
    var minSpan = W < 560 ? 0.011 : 0.014;
    if (maxX - minX < minSpan) { var cX = (maxX + minX) / 2; minX = cX - minSpan / 2; maxX = cX + minSpan / 2; }
    if (maxY - minY < minSpan) { var cY = (maxY + minY) / 2; minY = cY - minSpan / 2; maxY = cY + minSpan / 2; }
    var scale = Math.min((W - 2 * PAD) / (maxX - minX), (H - 2 * PAD) / (maxY - minY));
    var midX = (minX + maxX) / 2, midY = (minY + maxY) / 2;
    function toXY(p) {
      return { x: W / 2 + (p.lng * cosLat - midX) * scale, y: H / 2 - (p.lat - midY) * scale };
    }
    var own = toXY(company);
    // 반경 원: 위도 1도=111,320m 기준 근사. 가로·세로 축척이 같아 핀 거리와 원이 일치한다.
    var radiusPx = rLat * scale;

    // 이름표끼리 겹치면 글자가 뭉쳐 읽기 어려우므로, 이미 붙인 이름표와 자리가 겹치면 건너뛴다.
    var labelBoxes = [];
    function labelFits(x, y, text) {
      var w = Math.max(30, String(text).length * 6.6);
      var box = { l: x - w / 2, r: x + w / 2, t: y - 12, b: y + 2 };
      for (var i = 0; i < labelBoxes.length; i++) {
        var o = labelBoxes[i];
        if (box.l < o.r && box.r > o.l && box.t < o.b && box.b > o.t) return false;
      }
      labelBoxes.push(box);
      return true;
    }
    // 핀 자리도 미리 잡아 두어 이름표가 다른 핀 위에 겹쳐 그려지지 않게 한다.
    function pinBox(x, y) { labelBoxes.push({ l: x - 9, r: x + 9, t: y - 17, b: y + 2 }); }
    pinBox(own.x, own.y);
    branches.forEach(function (b) { var q = toXY(b); pinBox(q.x, q.y); });
    validComps.forEach(function (x) { var q = toXY(x.c); pinBox(q.x, q.y); });
    labelFits(own.x, own.y + 36, company.name);

    // 배경: 물길 · 공원 · 블록 · 도로 (좌표와 무관한 장식)
    var bg = '<rect x="0" y="0" width="' + W + '" height="' + H + '" class="m-bg"/>';
    bg += '<path class="m-water" d="M0 ' + (H * 0.82) + ' C' + (W * 0.2) + ' ' + (H * 0.76) + ' ' + (W * 0.34) + ' ' + (H * 0.9) + ' ' + (W * 0.52) + ' ' + (H * 0.84) +
      ' S' + (W * 0.84) + ' ' + (H * 0.72) + ' ' + W + ' ' + (H * 0.78) + ' L' + W + ' ' + H + ' L0 ' + H + ' Z"/>';
    bg += '<rect class="m-park" x="' + (W * 0.09) + '" y="' + (H * 0.13) + '" width="' + (W * 0.21) + '" height="' + (H * 0.23) + '" rx="12"/>';
    bg += '<rect class="m-park-2" x="' + (W * 0.68) + '" y="' + (H * 0.11) + '" width="' + (W * 0.23) + '" height="' + (H * 0.28) + '" rx="12"/>';
    bg += '<rect class="m-block" x="' + (W * 0.71) + '" y="' + (H * 0.57) + '" width="' + (W * 0.19) + '" height="' + (H * 0.21) + '" rx="10"/>';
    bg += '<rect class="m-block" x="' + (W * 0.13) + '" y="' + (H * 0.57) + '" width="' + (W * 0.17) + '" height="' + (H * 0.23) + '" rx="10"/>';
    for (var gy = 0; gy <= H; gy += 40) bg += '<line class="m-grid" x1="0" y1="' + gy + '" x2="' + W + '" y2="' + gy + '" stroke-width="1"/>';
    for (var gx = 0; gx <= W; gx += 40) bg += '<line class="m-grid" x1="' + gx + '" y1="0" x2="' + gx + '" y2="' + H + '" stroke-width="1"/>';
    var roads = [
      [0, H * 0.40, W, H * 0.40, 16], [0, H * 0.75, W, H * 0.75, 11],
      [W * 0.27, 0, W * 0.27, H, 13], [W * 0.66, 0, W * 0.66, H, 10],
      [0, H, W * 0.86, 0, 9]
    ];
    roads.forEach(function (r) {
      bg += '<line class="m-road" x1="' + r[0].toFixed(1) + '" y1="' + r[1].toFixed(1) + '" x2="' + r[2].toFixed(1) + '" y2="' + r[3].toFixed(1) + '" stroke-width="' + r[4] + '" stroke-linecap="round"/>';
      bg += '<line class="m-road-dash" x1="' + r[0].toFixed(1) + '" y1="' + r[1].toFixed(1) + '" x2="' + r[2].toFixed(1) + '" y2="' + r[3].toFixed(1) + '" stroke-width="1.3" stroke-dasharray="8 7"/>';
    });

    var layerText = [];
    if (showBranches()) layerText.push('주변 LG유플러스 지점');
    onCarriers().forEach(function (m) { layerText.push(m.label + ' 매장'); });
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(company.name) + ' 기준 ' + (layerText.length ? layerText.join('과 ') : '우리 매장만') + ' 지도">';
    svg += bg;
    svg += '<circle class="m-radius" cx="' + own.x.toFixed(1) + '" cy="' + own.y.toFixed(1) + '" r="' + radiusPx.toFixed(1) + '" fill="rgba(255,45,120,.09)" stroke-width="1.6" stroke-dasharray="7 5"/>';

    // LG유플러스 지점 (기본 표시) — 매장 배지 형태
    branches.forEach(function (b, i) {
      var p = toXY(b);
      var d = haversine(company, b);
      var outside = d > radius;
      var on = sel && sel.kind === 'uplus' && sel.idx === i;
      svg += '<g class="map-pin" data-uplus="' + i + '" role="button" tabindex="0" aria-label="LG유플러스 ' + esc(b.name) + ' ' + esc(b.type || '') + ' ' + fmtDist(d) + '" style="cursor:pointer;opacity:' + (outside ? '.5' : '1') + '">';
      if (on) svg += '<circle cx="' + p.x.toFixed(1) + '" cy="' + (p.y - 15).toFixed(1) + '" r="21" fill="rgba(230,0,126,.18)"/>';
      svg += '<path d="M' + (p.x - 5).toFixed(1) + ' ' + (p.y - 3).toFixed(1) + ' L' + (p.x + 5).toFixed(1) + ' ' + (p.y - 3).toFixed(1) + ' L' + p.x.toFixed(1) + ' ' + (p.y + 4).toFixed(1) + ' Z" fill="#e6007e"/>';
      svg += '<rect class="m-pin" x="' + (p.x - 14).toFixed(1) + '" y="' + (p.y - 31).toFixed(1) + '" width="28" height="28" rx="9" fill="#e6007e" stroke-width="2.2"/>';
      svg += '<text x="' + p.x.toFixed(1) + '" y="' + (p.y - 11).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">U+</text>';
      var ly = (i % 2 === 0) ? p.y + 19 : p.y + 32;
      if ((W >= 560 ? (!outside || on) : on) && labelFits(p.x, ly, b.name)) {
        svg += '<text class="m-label" x="' + p.x.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="700" paint-order="stroke" stroke-width="3.6">' + esc(b.name) + '</text>';
      }
      svg += '</g>';
    });

    // 경쟁매장 — 켠 통신사만, 통신사 색과 이름표로 그린다
    validComps.forEach(function (x, n) {
      var c = x.c, i = x.i;
      var meta = carrierMeta(x.carrier) || { label: '경쟁', color: '#64748b', soft: 'rgba(100,116,139,.20)' };
      var p = toXY(c);
      var d = haversine(company, c);
      var outside = d > radius;
      var on = sel && sel.kind === 'comp' && sel.idx === i;
      svg += '<g class="map-pin" data-comp="' + i + '" role="button" tabindex="0" aria-label="' + esc(meta.label + ' ' + c.name) + ' ' + fmtDist(d) + '" style="cursor:pointer;opacity:' + (outside ? '.55' : '1') + '">';
      if (on) svg += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="19" fill="' + meta.soft + '"/>';
      svg += '<path d="M' + p.x.toFixed(1) + ' ' + (p.y + 12).toFixed(1) + ' c-9 0 -15 -6 -15 -15 a15 15 0 0 1 30 0 c0 9 -6 15 -15 15 z" class="m-pin" fill="' + meta.color + '" stroke-width="2.2"/>';
      svg += '<text x="' + p.x.toFixed(1) + '" y="' + (p.y - 2).toFixed(1) + '" text-anchor="middle" font-size="' + (meta.label.length > 2 ? '8.4' : '9.6') + '" font-weight="900" fill="#fff">' + esc(meta.label) + '</text>';
      var ly = (n % 2 === 0) ? p.y + 29 : p.y - 22;
      if ((W >= 560 ? (!outside || on) : on) && labelFits(p.x, ly, c.name)) {
        svg += '<text class="m-label" x="' + p.x.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="700" paint-order="stroke" stroke-width="3.6">' + esc(c.name) + '</text>';
      }
      svg += '</g>';
    });

    svg += '<g class="map-pin" data-own="1" role="img" aria-label="우리 매장 ' + esc(company.name) + '">';
    svg += '<circle cx="' + own.x.toFixed(1) + '" cy="' + own.y.toFixed(1) + '" r="21" fill="rgba(255,45,120,.16)"/>';
    svg += '<path d="M' + own.x.toFixed(1) + ' ' + (own.y + 15).toFixed(1) + ' c-11 0 -18 -7 -18 -18 a18 18 0 0 1 36 0 c0 11 -7 18 -18 18 z" class="m-pin" fill="#ff2d78" stroke-width="2.4"/>';
    svg += '<text x="' + own.x.toFixed(1) + '" y="' + (own.y - 5).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">U+</text>';
    svg += '<text class="m-label-own" x="' + own.x.toFixed(1) + '" y="' + (own.y + 36).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="800" paint-order="stroke" stroke-width="4">' + esc(company.name) + '</text>';
    svg += '</g>';
    svg += '</svg>';

    box.innerHTML = svg + '<div class="map-zoom"><button type="button" id="zoomIn" aria-label="확대">+</button><button type="button" id="zoomOut" aria-label="축소">−</button><button type="button" id="zoomReset" aria-label="초기화" style="font-size:12px">⟲</button></div>';
    applyMapZoom(box);
    $('zoomIn').addEventListener('click', function () { mapZoom = Math.min(3, mapZoom * 1.25); applyMapZoom(box); });
    $('zoomOut').addEventListener('click', function () { mapZoom = Math.max(1, mapZoom / 1.25); applyMapZoom(box); });
    $('zoomReset').addEventListener('click', function () { mapZoom = 1; applyMapZoom(box); });
  }

  function carrierSummary(company, key, radius) {
    var all = carrierStores(company, key).filter(function (x) { return x.c.lat != null && x.c.lng != null; })
      .map(function (x) { return { c: x.c, d: haversine(company, x.c) }; })
      .sort(function (a, b) { return a.d - b.d; });
    var within = all.filter(function (x) { return x.d <= radius; });
    var rated = within.filter(function (x) { return isFinite(num(x.c.rating)); });
    var avg = rated.length ? (rated.reduce(function (t, x) { return t + num(x.c.rating); }, 0) / rated.length).toFixed(1) : null;
    return { all: all, within: within, avg: avg };
  }

  function renderMapSummary(company, radius) {
    var box = $('radiusSummary');
    if (!company) { box.textContent = ''; return; }
    if (company.lat == null || company.lng == null) { box.textContent = '좌표 없음 — 엑셀의 위도·경도 열을 채워 주세요.'; return; }
    var uOn = showBranches();
    var carriers = onCarriers();
    if (!uOn && !carriers.length) { box.innerHTML = '지점 표시 꺼짐 · 우리 매장 기준점만 표시합니다'; return; }
    var label = radiusLabel(radius);
    var parts = [];
    if (uOn) {
      var branches = branchList(company).map(function (b) { return { c: b, d: haversine(company, b) }; })
        .sort(function (a, b) { return a.d - b.d; });
      var bWithin = branches.filter(function (x) { return x.d <= radius; });
      var uText = '<span class="ctag lgu">LG유플러스</span> <b>' + bWithin.length + '곳</b>';
      if (bWithin.length) uText += ' <span class="muted">최근접 ' + esc(bWithin[0].c.name) + ' ' + fmtDist(bWithin[0].d) + '</span>';
      parts.push(uText);
    }
    carriers.forEach(function (m) {
      var s = carrierSummary(company, m.key, radius);
      var cText = '<span class="ctag ' + m.key.toLowerCase() + '">' + m.label + '</span> <b>' + s.within.length + '곳</b>';
      if (s.avg) cText += ' <span class="muted">평균 평점 ' + s.avg + '</span>';
      parts.push(cText);
    });
    box.innerHTML = '반경 ' + label + ' 내 ' + parts.join(' <span class="muted">·</span> ');
  }

  function renderNearbyList(company, radius, sel) {
    var uBox = $('uplusList'), uBlock = $('uplusBlock');
    var blocks = {
      KT: { list: $('ktList'), block: $('ktBlock'), count: 'ktCount' },
      SKT: { list: $('sktList'), block: $('sktBlock'), count: 'sktCount' }
    };
    COMP_CARRIERS.forEach(function (m) {
      var node = blocks[m.key];
      if (!node || !node.block || !node.list) return;
      if (!company || company.lat == null || !showCarrier(m.key)) {
        node.block.hidden = true;
        node.list.innerHTML = '';
        setText(node.count, '');
        return;
      }
      var all = carrierStores(company, m.key).filter(function (x) { return x.c.lat != null && x.c.lng != null; })
        .map(function (x) { return { c: x.c, i: x.i, d: haversine(company, x.c) }; })
        .sort(function (a, b) { return a.d - b.d; });
      var within = all.filter(function (x) { return x.d <= radius; });
      node.block.hidden = false;
      setText(node.count, '반경 ' + radiusLabel(radius) + ' 내 ' + within.length + '곳 · 전체 ' + all.length + '곳');
      node.list.innerHTML = all.map(function (x) {
        var out = x.d > radius;
        var on = sel && sel.kind === 'comp' && sel.idx === x.i;
        return '<button type="button" class="comp-card' + (on ? ' active' : '') + '" data-comp-card="' + x.i + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
          '<b>' + esc(x.c.name) + ' <span class="pill brand-' + m.key.toLowerCase() + '">' + m.label + '</span>' + (out ? ' <span class="pill warn">반경 밖</span>' : '') + '</b>' +
          '<small><span class="dist">' + fmtDist(x.d) + '</span> · 평점 ' + num(x.c.rating).toFixed(1) + ' · 리뷰 ' + x.c.reviews + '개<br>' + esc(x.c.hours || '') + ' · ' + esc(x.c.recent || '') + '</small></button>';
      }).join('') || '<p class="muted">등록된 ' + m.label + ' 매장이 없습니다.</p>';
    });

    if (!company || company.lat == null) {
      uBox.innerHTML = '';
      if (uBlock) uBlock.hidden = true;
      setText('uplusCount', '');
      return;
    }
    if (!showBranches()) {
      if (uBlock) uBlock.hidden = true;
      uBox.innerHTML = '';
      setText('uplusCount', '');
      return;
    }
    var branches = branchList(company).map(function (b) { return { c: b, d: haversine(company, b) }; })
      .sort(function (a, b) { return a.d - b.d; });
    var bWithin = branches.filter(function (x) { return x.d <= radius; });
    if (uBlock) uBlock.hidden = false;
    setText('uplusCount', '반경 ' + radiusLabel(radius) + ' 내 ' + bWithin.length + '곳 · 전체 ' + branches.length + '곳');
    uBox.innerHTML = branches.map(function (x, i) {
      var out = x.d > radius;
      var on = sel && sel.kind === 'uplus' && sel.idx === i;
      return '<button type="button" class="comp-card uplus-card' + (on ? ' active' : '') + '" data-uplus-card="' + i + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        '<b>' + esc(x.c.name) + ' <span class="pill info">' + esc(x.c.type || '지점') + '</span>' + (out ? ' <span class="pill warn">반경 밖</span>' : '') + '</b>' +
        '<small><span class="dist">' + fmtDist(x.d) + '</span> · ' + esc(x.c.hours || '영업시간 미등록') + '<br>' + esc(x.c.note || '') + '</small></button>';
    }).join('') || '<p class="muted">이 업체 주변 LG유플러스 지점 정보가 없습니다. 샘플 업체를 고르거나, 등록된 지점이 있는 업체를 선택해 보세요.</p>';
  }

  function renderMapInfo(company, sel) {
    var card = $('mapCompanyInfo');
    if (!company || !sel) { card.hidden = true; card.innerHTML = ''; return; }
    if (sel.kind === 'uplus') {
      var b = branchList(company)[sel.idx];
      if (!b) { card.hidden = true; card.innerHTML = ''; return; }
      var bd = haversine(company, b);
      card.innerHTML = '<div class="compare-head"><div><b>' + esc(b.name) + '</b> <span class="chip chip-pink">LG유플러스 지점</span> <span class="chip chip-soft">' + esc(b.type || '지점') + '</span>' +
        '<div class="muted" style="margin-top:2px">우리 매장 ' + esc(company.name) + ' 기준</div></div>' +
        '<span class="chip chip-blue">' + (isFinite(bd) ? fmtDist(bd) : '–') + '</span></div>' +
        '<div class="compare-grid">' +
        '<div><span>구분</span><b>' + esc(b.type || '–') + '</b></div>' +
        '<div><span>영업시간</span><b>' + esc(b.hours || '–') + '</b></div>' +
        '<div><span>거리</span><b>' + (isFinite(bd) ? fmtDist(bd) : '–') + '</b></div>' +
        '<div><span>안내</span><b>' + esc(b.note || '–') + '</b></div>' +
        '</div>';
      card.hidden = false;
      return;
    }
    var idx = sel.idx;
    if (!company.competitors[idx]) { card.hidden = true; card.innerHTML = ''; return; }
    var c = company.competitors[idx];
    var meta = carrierMeta(carrierOf(c));
    var d = haversine(company, c);
    var distText = isFinite(d) ? fmtDist(d) : '–';
    card.innerHTML = '<div class="compare-head"><div><b>' + esc(c.name) + '</b> <span class="chip chip-soft">' + esc(meta ? meta.label + ' 경쟁매장' : '경쟁매장') + '</span>' +
      '<div class="muted" style="margin-top:2px">' + esc(company.name) + ' 기준 · 주소 ' + esc(company.address || '미입력') + '</div></div>' +
      '<span class="chip chip-pink">' + distText + '</span></div>' +
      '<div class="compare-grid">' +
      '<div><span>평점</span><b>' + num(c.rating).toFixed(1) + '</b></div>' +
      '<div><span>리뷰</span><b>' + c.reviews + '개</b></div>' +
      '<div><span>영업시간</span><b>' + esc(c.hours || '–') + '</b></div>' +
      '<div><span>최근 콘텐츠</span><b>' + esc(c.recent || '–') + '</b></div>' +
      '</div>';
    card.hidden = false;
  }

  function selectPin(kind, idx) {
    var company = mapCompany();
    if (!company) return;
    state.map.sel = { kind: kind, idx: idx };
    var radius = num(state.map.radius, 1000);
    drawMap(company, radius, state.map.sel);
    renderNearbyList(company, radius, state.map.sel);
    renderMapInfo(company, state.map.sel);
    save();
  }

  function syncToggle(btnId, stateId, legendId, on) {
    var btn = $(btnId);
    if (!btn) return;
    btn.setAttribute('aria-checked', on ? 'true' : 'false');
    btn.classList.toggle('on', on);
    var chip = $(stateId);
    if (chip) chip.textContent = on ? '켜짐' : '꺼짐';
    var legend = $(legendId);
    if (legend) legend.classList.toggle('off', !on);
  }

  // LG유플러스 · KT · SKT 세 토글의 상태를 한 번에 화면에 맞춘다.
  function syncCarrierToggles() {
    syncToggle('uplusToggle', 'uplusToggleState', 'legendUplus', showBranches());
    syncToggle('ktToggle', 'ktToggleState', 'legendKt', showCarrier('KT'));
    syncToggle('sktToggle', 'sktToggleState', 'legendSkt', showCarrier('SKT'));
  }

  function renderMap() {
    var sel = $('mapCompany');
    var keep = sel.value || state.map.companyId;
    sel.innerHTML = state.companies.map(function (c) {
      return '<option value="' + esc(c.id) + '">[' + esc(c.region) + '] ' + esc(c.name) + '</option>';
    }).join('');
    if (keep && state.companies.some(function (c) { return c.id === keep; })) sel.value = keep;
    var company = mapCompany();
    if (company) {
      state.map.companyId = company.id;
      sel.value = company.id;
    }
    var radius = num(state.map.radius, 1000);
    $$('#radiusRow .radius-btn').forEach(function (b) {
      b.classList.toggle('active', num(b.getAttribute('data-radius')) === radius);
    });
    syncCarrierToggles();
    var mSel = currentSel();
    drawMap(company, radius, mSel);
    renderMapSummary(company, radius);
    renderNearbyList(company, radius, mSel);
    renderMapInfo(company, mSel);
  }

  /* ---------- 팀 · 활동 ---------- */
  function teamStats() {
    var teams = {};
    state.companies.forEach(function (c) {
      if (!teams[c.team]) teams[c.team] = { team: c.team, assigned: 0, done: 0, possible: 0 };
      teams[c.team].assigned += 1;
      teams[c.team].possible += ACTS.length;
      ACTS.forEach(function (a) { if (c.activities[a.key]) teams[c.team].done += 1; });
    });
    return Object.keys(teams).map(function (k) { return teams[k]; }).sort(function (a, b) {
      return (b.done / (b.possible || 1)) - (a.done / (a.possible || 1));
    });
  }

  function renderTeams() {
    var goal = num(state.settings.goal, 85);
    var stats = teamStats();
    $('teamCharts').innerHTML = stats.map(function (t, i) {
      var rate = rateOf(t.done, t.possible);
      var achieved = goal ? Math.round(rate / goal * 100) : 0;
      return '<div class="team-row"><div class="team-row-top"><b>' + esc(t.team) + '</b>' +
        '<span>배정 ' + t.assigned + '곳 · 완료 ' + t.done + '/' + t.possible + ' · <b style="color:var(--ink)">' + rate + '%</b></span></div>' +
        '<div class="bar' + (i === 0 ? '' : ' blue') + '"><i style="width:' + Math.min(100, rate) + '%"></i></div>' +
        '<div class="muted" style="margin-top:5px">주간 목표 ' + goal + '% 대비 달성률 ' + achieved + '%</div></div>';
    }).join('') || '<p class="muted">팀 정보가 없습니다.</p>';

    $('teamTbody').innerHTML = stats.map(function (t) {
      var rate = rateOf(t.done, t.possible);
      var achieved = goal ? Math.round(rate / goal * 100) : 0;
      return '<tr><td><b>' + esc(t.team) + '</b></td><td>' + t.assigned + '</td><td>' + t.done + ' / ' + t.possible + '</td><td><b>' + rate + '%</b></td><td>' + achieved + '%</td></tr>';
    }).join('') || '<tr><td colspan="5" class="muted">데이터가 없습니다.</td></tr>';
  }

  function renderActivitySelect() {
    var sel = $('activityCompany');
    var cur = sel.value || state.view.activityCompany || (state.companies[0] && state.companies[0].id) || '';
    sel.innerHTML = state.companies.map(function (c) {
      return '<option value="' + esc(c.id) + '">[' + esc(c.region) + '] ' + esc(c.name) + ' (' + esc(c.team) + ')</option>';
    }).join('');
    if (cur) sel.value = cur;
    renderChecks();
  }

  function renderChecks() {
    var id = $('activityCompany').value;
    var c = id ? byId(id) : null;
    var box = $('activityChecks');
    if (!c) { box.innerHTML = '<p class="muted">업체를 선택하세요.</p>'; setText('activitySummary', ''); return; }
    state.view.activityCompany = c.id;
    box.innerHTML = ACTS.map(function (a) {
      var on = !!c.activities[a.key];
      return '<button type="button" class="act' + (on ? ' done' : '') + '" data-act="' + a.key + '" aria-pressed="' + on + '">' +
        '<span class="box">' + (on ? '✓' : '') + '</span><span><b>' + esc(a.label) + '</b><small>' + esc(a.desc) + '</small></span></button>';
    }).join('');
    var done = ACTS.filter(function (a) { return c.activities[a.key]; }).length;
    setText('activitySummary', c.name + ' · ' + done + '/5 완료');
    renderLog();
  }

  function renderLog() {
    var ul = $('activityLog');
    if (!state.log.length) { ul.innerHTML = '<li class="muted">아직 체크 기록이 없습니다.</li>'; return; }
    ul.innerHTML = state.log.slice(0, 12).map(function (l) {
      return '<li><time>' + esc(fmtKstShort(l.at)) + '</time><span>' + esc(l.company) + ' · ' + esc(LEGACY_LABEL[l.label] || l.label) +
        ' <b style="color:' + (l.on ? 'var(--green)' : 'var(--muted)') + '">' + (l.on ? '완료' : '해제') + '</b></span></li>';
    }).join('');
  }

  function toggleActivity(key) {
    var id = $('activityCompany').value;
    var c = id ? byId(id) : null;
    if (!c) return;
    c.activities[key] = !c.activities[key];
    var label = (ACTS.filter(function (a) { return a.key === key; })[0] || {}).label || key;
    state.log.unshift({ at: new Date().toISOString(), company: c.name, label: label, on: c.activities[key] });
    state.log = state.log.slice(0, 60);
    save();
    renderChecks(); renderKpis(); renderTeams(); renderList();
    toast(c.name + ' · ' + label + (c.activities[key] ? ' 완료' : ' 해제'));
  }

  /* ---------- 데이터: CSV ---------- */
  var CSV_HEAD = ['업체명', '업종', '지역', '주소', '규모(인)', '담당팀', '상태', '현재통신사', '약정만료', '회선수', '영업단계', '방문상담', '제안서전달', '견적제출', '계약검토', '개통완료', '위도', '경도', '신규'];

  function q(v) {
    v = String(v == null ? '' : v);
    return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
  }
  function buildCsv() {
    var rows = [CSV_HEAD.join(',')];
    state.companies.forEach(function (c) {
      rows.push([
        c.name, c.industry, c.region, c.address || '', c.size, c.team, c.status,
        c.carrier || '', c.contractEnd || '', c.lines || '', c.stage || '',
        c.activities.visit ? '완료' : '미완료',
        c.activities.proposal ? '완료' : '미완료',
        c.activities.quote ? '완료' : '미완료',
        c.activities.contract ? '완료' : '미완료',
        c.activities.activation ? '완료' : '미완료',
        c.lat == null ? '' : c.lat,
        c.lng == null ? '' : c.lng,
        c.isNew ? '예' : ''
      ].map(q).join(','));
    });
    return rows.join('\r\n');
  }

  function todayStamp() {
    var p = kstParts(new Date());
    return p.year + p.month + p.day;
  }

  function download(filename, text, type) {
    var blob = new Blob([text], { type: type || 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  /* ---------- 데이터: 업로드 파싱 ---------- */
  function decodeBuffer(buf) {
    try { return new TextDecoder('utf-8', { fatal: true }).decode(buf); }
    catch (e) {
      try { return new TextDecoder('euc-kr').decode(buf); }
      catch (e2) { return new TextDecoder('utf-8').decode(buf); }
    }
  }

  function parseCsv(text) {
    text = String(text).replace(/^\uFEFF/, '');
    var rows = [], row = [], cur = '', inQ = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (inQ) {
        if (ch === '"') {
          if (text[i + 1] === '"') { cur += '"'; i++; }
          else inQ = false;
        } else cur += ch;
      } else if (ch === '"') inQ = true;
      else if (ch === ',') { row.push(cur); cur = ''; }
      else if (ch === '\n') { row.push(cur); cur = ''; rows.push(row); row = []; }
      else if (ch !== '\r') cur += ch;
    }
    if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (x) { return String(x).trim() !== ''; }); });
  }

  function inflateRaw(bytes) {
    if (typeof DecompressionStream === 'undefined') {
      return Promise.reject(new Error('이 브라우저는 XLSX 압축 해제를 지원하지 않습니다. CSV로 올려 주세요.'));
    }
    var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Response(stream).arrayBuffer().then(function (buf) { return new Uint8Array(buf); });
  }

  function unzip(buf) {
    var u8 = new Uint8Array(buf);
    var dv = new DataView(buf);
    var eocd = -1;
    for (var i = u8.length - 22; i >= Math.max(0, u8.length - 66000); i--) {
      if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) return Promise.reject(new Error('XLSX 파일 구조를 읽을 수 없습니다.'));
    var count = dv.getUint16(eocd + 10, true);
    var off = dv.getUint32(eocd + 16, true);
    var files = {};
    var jobs = [];
    for (var n = 0; n < count; n++) {
      if (dv.getUint32(off, true) !== 0x02014b50) break;
      var method = dv.getUint16(off + 10, true);
      var csize = dv.getUint32(off + 20, true);
      var nameLen = dv.getUint16(off + 28, true);
      var extraLen = dv.getUint16(off + 30, true);
      var cmtLen = dv.getUint16(off + 32, true);
      var localOff = dv.getUint32(off + 42, true);
      var name = new TextDecoder('utf-8').decode(u8.slice(off + 46, off + 46 + nameLen));
      var lNameLen = dv.getUint16(localOff + 26, true);
      var lExtraLen = dv.getUint16(localOff + 28, true);
      var dataStart = localOff + 30 + lNameLen + lExtraLen;
      var data = u8.slice(dataStart, dataStart + csize);
      (function (name, method, data) {
        if (method === 0) { files[name] = Promise.resolve(data); }
        else if (method === 8) { files[name] = inflateRaw(data); }
      })(name, method, data);
      off += 46 + nameLen + extraLen + cmtLen;
    }
    Object.keys(files).forEach(function (k) { jobs.push(files[k].then(function (v) { files[k] = v; })); });
    return Promise.all(jobs).then(function () { return files; });
  }

  function xmlText(s) {
    return String(s)
      .replace(/<[^>]*>/g, '')
      .replace(/&#x([0-9a-fA-F]+);/g, function (m, h) { return String.fromCodePoint(parseInt(h, 16)); })
      .replace(/&#(\d+);/g, function (m, d) { return String.fromCodePoint(parseInt(d, 10)); })
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
  }

  function colIndex(ref) {
    var m = /^([A-Z]+)/.exec(ref || '');
    if (!m) return 0;
    var s = m[1], n = 0;
    for (var i = 0; i < s.length; i++) n = n * 26 + (s.charCodeAt(i) - 64);
    return n - 1;
  }

  function xlsxRows(buf) {
    return unzip(buf).then(function (files) {
      var dec = new TextDecoder('utf-8');
      var shared = [];
      if (files['xl/sharedStrings.xml']) {
        var sx = dec.decode(files['xl/sharedStrings.xml']);
        var sis = sx.match(/<si>[\s\S]*?<\/si>/g) || [];
        shared = sis.map(function (si) {
          var ts = si.match(/<t[^>]*>[\s\S]*?<\/t>/g) || [];
          return ts.map(xmlText).join('');
        });
      }
      var sheetKey = Object.keys(files).filter(function (k) { return /^xl\/worksheets\/sheet\d+\.xml$/.test(k); }).sort()[0];
      if (!sheetKey) throw new Error('XLSX 안에서 시트를 찾지 못했습니다.');
      var sheet = dec.decode(files[sheetKey]);
      var rows = [], maxCol = 0;
      var rowMatches = sheet.match(/<row[^>]*>[\s\S]*?<\/row>/g) || [];
      rowMatches.forEach(function (rx) {
        var cells = [];
        var re = /<c([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g;
        var m;
        while ((m = re.exec(rx))) {
          var attrs = m[1] || '';
          var inner = m[2] || '';
          var refM = /r="([A-Z]+\d+)"/.exec(attrs);
          var idx = refM ? colIndex(refM[1]) : cells.length;
          var type = (/t="([^"]+)"/.exec(attrs) || [])[1] || '';
          var val = '';
          if (type === 's') {
            var vm = /<v>([\s\S]*?)<\/v>/.exec(inner);
            val = vm ? (shared[num(xmlText(vm[1]))] || '') : '';
          } else if (type === 'inlineStr') {
            var ts = inner.match(/<t[^>]*>[\s\S]*?<\/t>/g) || [];
            val = ts.map(xmlText).join('');
          } else {
            var vm2 = /<v>([\s\S]*?)<\/v>/.exec(inner);
            val = vm2 ? xmlText(vm2[1]) : '';
          }
          cells[idx] = val;
          if (idx + 1 > maxCol) maxCol = idx + 1;
        }
        rows.push(cells);
      });
      return rows.map(function (r) {
        var out = [];
        for (var i = 0; i < maxCol; i++) out.push(r[i] == null ? '' : r[i]);
        return out;
      }).filter(function (r) { return r.some(function (x) { return String(x).trim() !== ''; }); });
    });
  }

  /* ---------- 데이터: 업로드 반영 ---------- */
  var HEAD_ALIASES = {
    '업체명': 'name', '업체': 'name', '상호': 'name', '상호명': 'name',
    '업종': 'industry', '지역': 'region', '규모': 'size', '규모인': 'size', '직원수': 'size',
    '담당': 'team', '담당팀': 'team', '팀': 'team', '상태': 'status',
    '플레이스등록': 'place', '플레이스': 'place', '플레이스등록여부': 'place',
    '주소': 'address', '도로명주소': 'address', '매장주소': 'address', '지번주소': 'address',
    '현재통신사': 'carrier', '통신사': 'carrier', '사용통신사': 'carrier',
    '약정만료': 'contractEnd', '약정만료일': 'contractEnd', '약정': 'contractEnd', '약정기간': 'contractEnd',
    '회선수': 'lines', '회선': 'lines', '보유회선': 'lines',
    '영업단계': 'stage', '단계': 'stage', '진행단계': 'stage',
    '지역검색순위': 'localRank', '지역순위': 'localRank', '지역검색': 'localRank',
    '블로그상위건수': 'blogTop', '블로그상위': 'blogTop', '상위노출': 'blogTop',
    '블로그순위': 'blogRank', '블로그': 'blogRank',
    '전주대비': 'rankChange', '순위변동': 'rankChange',
    '방문': 'visit', '방문상담': 'visit',
    '제안서전달': 'proposal', '제안서': 'proposal',
    '견적제출': 'quote', '견적서': 'quote',
    '계약검토': 'contract', '계약서검토': 'contract',
    '개통완료': 'activation', '개통': 'activation',
    // 예전 양식(플레이스활동·사진등록·블로그활동·리뷰안내)으로 올린 파일도 계속 읽는다.
    '플레이스활동': 'placeAct', '사진등록': 'photo', '사진': 'photo',
    '블로그활동': 'blogAct', '리뷰안내': 'review', '리뷰': 'review',
    '위도': 'lat', '경도': 'lng',
    '신규': 'isNew', '신규업체': 'isNew'
  };
  function normHead(h) { return String(h || '').replace(/[\s()\[\]_]/g, '').replace(/인$/, ''); }
  function truthy(v) {
    var t = String(v).trim();
    if (/^(미완료|미등록|없음|x|n|no|false|0|아니오|-)$/i.test(t)) return false;
    return /^(완료|등록|o|y|yes|true|1|예|했음|有)$/i.test(t);
  }
  function cell(row, i) { return i == null ? '' : String(row[i] == null ? '' : row[i]).trim(); }

  function applyRows(rows) {
    if (!rows.length) throw new Error('파일에 데이터가 없습니다.');
    var head = rows[0];
    var idx = {};
    head.forEach(function (h, i) {
      var key = HEAD_ALIASES[normHead(h)];
      if (key && idx[key] == null) idx[key] = i;
    });
    if (idx.name == null) throw new Error('머리글에 "업체명" 열이 없습니다. CSV 다운로드 파일의 머리글을 참고하세요.');

    var added = 0, updated = 0, skipped = 0, errors = [];
    rows.slice(1).forEach(function (r, ri) {
      var rowNo = ri + 2; // 머리글(1행) 다음부터
      var name = cell(r, idx.name);
      if (!name) { skipped += 1; return; }
      var c = state.companies.filter(function (x) { return x.name === name; })[0];
      if (!c) {
        c = normalizeCompany({
          name: name, industry: '미지정', region: '', size: 0, team: '미지정',
          status: '정상', isNew: false, activities: {}
        }, state.companies.length);
        c.id = 'u' + Date.now() + '_' + state.companies.length;
        state.companies.push(c);
        added += 1;
      } else updated += 1;
      // 행·열 번호를 포함한 오류 기록 (조용히 무시하지 않는다)
      function bad(col, msg) { errors.push(rowNo + '행 ' + col + ' 열: ' + msg); }
      function numCell(key, label) {
        var v = cell(r, idx[key]);
        if (v === '') return null; // 빈 칸은 기존 값 유지
        var n = Number(v);
        if (!isFinite(n)) { bad(label, '\'' + v + '\'는 숫자가 아닙니다. 기존 값을 유지합니다.'); return null; }
        return n;
      }
      function knownCell(key, label) {
        var v = cell(r, idx[key]);
        if (v === '') return null; // 빈 칸은 기존 값 유지
        if (/^(미완료|미등록|없음|x|n|no|false|0|아니오|-)$/i.test(v)) return false;
        if (/^(완료|등록|o|y|yes|true|1|예|했음|有)$/i.test(v)) return true;
        bad(label, '\'' + v + '\'는 완료/미완료로 적어 주세요. 기존 값을 유지합니다.');
        return null;
      }

      if (idx.industry != null && cell(r, idx.industry)) c.industry = cell(r, idx.industry);
      if (idx.region != null && cell(r, idx.region)) c.region = cell(r, idx.region);
      var sz = idx.size != null ? numCell('size', '규모(인)') : null;
      if (sz != null) c.size = sz;
      if (idx.team != null && cell(r, idx.team)) c.team = cell(r, idx.team);
      if (idx.status != null && cell(r, idx.status)) {
        if (/^(정상|주의|미노출)$/.test(cell(r, idx.status))) c.status = cell(r, idx.status);
        else bad('상태', '\'' + cell(r, idx.status) + '\'는 정상/주의/미노출 중 하나여야 합니다. 기존 값을 유지합니다.');
      }
      var pl = idx.place != null ? knownCell('place', '플레이스등록') : null;
      if (pl != null) c.place = pl;
      if (idx.address != null && cell(r, idx.address)) c.address = cell(r, idx.address);
      if (idx.carrier != null && cell(r, idx.carrier)) {
        var cv = cell(r, idx.carrier).toUpperCase().replace(/\s/g, '');
        if (/^LG(U\+)?(유플러스)?$/.test(cv)) cv = 'LG유플러스';
        if (cv === 'LGU+' || cv === 'LG') cv = 'LG유플러스';
        if (cv === 'SK' || cv === 'SKT' || cv === 'SK텔레콤') cv = 'SKT';
        if (cv === 'KT') cv = 'KT';
        if (/^(KT|SKT|LG유플러스|미확인|없음|모름)$/.test(cv)) c.carrier = cv === '없음' || cv === '모름' ? '미확인' : cv;
        else bad('현재통신사', '\'' + cell(r, idx.carrier) + '\'는 KT/SKT/LG유플러스/미확인 중 하나로 적어 주세요. 기존 값을 유지합니다.');
      }
      if (idx.contractEnd != null && cell(r, idx.contractEnd)) c.contractEnd = cell(r, idx.contractEnd);
      if (idx.lines != null && cell(r, idx.lines)) c.lines = cell(r, idx.lines);
      if (idx.stage != null && cell(r, idx.stage)) {
        var sv = cell(r, idx.stage).replace(/\s/g, '');
        if (/^초기접촉$/.test(sv)) sv = '초기접촉';
        if (/^(제안|견적|제안견적|제안·견적)$/.test(sv)) sv = '제안·견적';
        if (/^계약검토$/.test(sv)) sv = '계약검토';
        if (/^계약완료$/.test(sv)) sv = '계약완료';
        if (/^(초기접촉|제안·견적|계약검토|계약완료)$/.test(sv)) c.stage = sv;
        else bad('영업단계', '\'' + cell(r, idx.stage) + '\'는 초기접촉/제안·견적/계약검토/계약완료 중 하나로 적어 주세요. 기존 값을 유지합니다.');
      }
      var lr = idx.localRank != null ? numCell('localRank', '지역검색순위') : null;
      if (lr != null) c.localRank = lr;
      var br = idx.blogRank != null ? numCell('blogRank', '블로그순위') : null;
      if (br != null) c.blogRank = br;
      var bt = idx.blogTop != null ? numCell('blogTop', '블로그상위건수') : null;
      if (bt != null) c.blogTop = bt;
      var rc = idx.rankChange != null ? numCell('rankChange', '전주대비') : null;
      if (rc != null) c.rankChange = rc;
      var aVisit = idx.visit != null ? knownCell('visit', '방문상담') : null;
      if (aVisit != null) c.activities.visit = aVisit;
      var aProposal = idx.proposal != null ? knownCell('proposal', '제안서전달') : null;
      if (aProposal == null && idx.placeAct != null) aProposal = knownCell('placeAct', '플레이스활동');
      if (aProposal != null) c.activities.proposal = aProposal;
      var aQuote = idx.quote != null ? knownCell('quote', '견적제출') : null;
      if (aQuote == null && idx.photo != null) aQuote = knownCell('photo', '사진등록');
      if (aQuote != null) c.activities.quote = aQuote;
      var aContract = idx.contract != null ? knownCell('contract', '계약검토') : null;
      if (aContract == null && idx.blogAct != null) aContract = knownCell('blogAct', '블로그활동');
      if (aContract != null) c.activities.contract = aContract;
      var aActivation = idx.activation != null ? knownCell('activation', '개통완료') : null;
      if (aActivation == null && idx.review != null) aActivation = knownCell('review', '리뷰안내');
      if (aActivation != null) c.activities.activation = aActivation;
      // 신규 표시: 파일의 '신규' 열이 있으면 그 값을 따르고, 없으면 새로 추가된 행도 신규로 표시하지 않는다.
      if (idx.isNew != null && cell(r, idx.isNew) !== '') {
        var nv = cell(r, idx.isNew);
        if (/^(신규|예|o|y|yes|true|1)$/i.test(nv)) c.isNew = true;
        else if (/^(아니오|없음|x|n|no|false|0|-)$/i.test(nv)) c.isNew = false;
        else bad('신규', '\'' + nv + '\'는 예/아니오로 적어 주세요. 기존 값을 유지합니다.');
      }
      if (idx.lat != null && cell(r, idx.lat) !== '') {
        var la = Number(cell(r, idx.lat));
        if (isFinite(la)) c.lat = la; else bad('위도', '\'' + cell(r, idx.lat) + '\'는 숫자가 아닙니다. 기존 값을 유지합니다.');
      }
      if (idx.lng != null && cell(r, idx.lng) !== '') {
        var ln = Number(cell(r, idx.lng));
        if (isFinite(ln)) c.lng = ln; else bad('경도', '\'' + cell(r, idx.lng) + '\'는 숫자가 아닙니다. 기존 값을 유지합니다.');
      }
    });
    state.source = 'upload';
    save();
    renderAll();
    return { added: added, updated: updated, skipped: skipped, errors: errors, total: state.companies.length };
  }

  function showUploadResult(res, filename) {
    var box = $('uploadResult');
    box.hidden = false;
    box.innerHTML = '<b>' + esc(filename) + '</b> 반영 완료 — ' +
      '갱신 <span class="ok">' + res.updated + '개</span> · 추가 <span class="ok">' + res.added + '개</span> · 건너뜀 ' + res.skipped + '개 · 전체 ' + res.total + '개' +
      (res.errors.length ? '<ul>' + res.errors.slice(0, 50).map(function (e) { return '<li class="bad">' + esc(e) + '</li>'; }).join('') + '</ul>' + (res.errors.length > 50 ? '<p class="muted">외 오류 ' + (res.errors.length - 50) + '건이 더 있습니다.</p>' : '') : '') +
      '<p class="muted" style="margin:8px 0 0">업체명이 같으면 기존 업체를 갱신하고, 없으면 새로 추가합니다. 삭제는 하지 않습니다.</p>';
    toast('업체 목록을 반영했습니다.');
  }

  function handleUpload(file) {
    if (!file) return;
    if (/\.xls$/i.test(file.name)) {
      var boxXls = $('uploadResult');
      boxXls.hidden = false;
      boxXls.innerHTML = '<p class="bad" style="margin:0">구버전 .xls 파일은 지원하지 않습니다. 엑셀에서 .xlsx 또는 CSV로 저장한 뒤 올려 주세요.</p>';
      toast('구버전 .xls 파일은 올릴 수 없습니다.');
      return;
    }
    if (!/\.xlsx$/i.test(file.name) && !/\.csv$/i.test(file.name)) {
      var boxExt = $('uploadResult');
      boxExt.hidden = false;
      boxExt.innerHTML = '<p class="bad" style="margin:0">CSV 또는 XLSX 파일만 올릴 수 있습니다.</p>';
      toast('CSV 또는 XLSX 파일만 올릴 수 있습니다.');
      return;
    }
    var isXlsx = /\.xlsx$/i.test(file.name);
    var reader = new FileReader();
    reader.onload = function () {
      var promise;
      if (isXlsx) {
        promise = xlsxRows(reader.result).then(function (rows) { return rows; });
      } else {
        promise = Promise.resolve(parseCsv(decodeBuffer(reader.result)));
      }
      promise.then(function (rows) {
        var res = applyRows(rows);
        showUploadResult(res, file.name);
      }).catch(function (err) {
        var box = $('uploadResult');
        box.hidden = false;
        box.innerHTML = '<p class="bad" style="margin:0">업로드 실패 — ' + esc(err.message) + '</p>';
        toast('업로드에 실패했습니다.');
      });
    };
    if (isXlsx) reader.readAsArrayBuffer(file);
    else reader.readAsArrayBuffer(file);
  }

  /* ---------- 데이터: JSON 백업/복원 ---------- */
  function backupJson() {
    var payload = {
      app: 'lgu-2mode-plan1',
      version: 1,
      exportedAt: new Date().toISOString(),
      settings: Object.assign({}, state.settings, { aiKey: '' }), // 백업 파일에는 AI 키를 포함하지 않는다
      companies: state.companies,
      favorites: state.favorites,
      history: state.history,
      log: state.log
    };
    download('lgu-2mode-plan1-백업-' + todayStamp() + '.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    toast('JSON 백업 파일을 내려받았습니다.');
  }

  var pendingRestore = null;
  // 백업 파일 구조 검증: companies 배열(빈 배열 허용), 각 업체의 업체명, settings·favorites·history·log 형태 확인
  function validateBackup(data) {
    var errs = [];
    if (!data || typeof data !== 'object') return ['JSON 객체가 아닙니다.'];
    if (data.app && data.app !== 'lgu-2mode-plan1') errs.push('app 값이 이 앱의 백업이 아닙니다(' + data.app + ').');
    if (!Array.isArray(data.companies)) errs.push('companies 배열이 없습니다.');
    else data.companies.forEach(function (c, i) {
      if (!c || typeof c !== 'object') errs.push((i + 1) + '번째 업체가 객체가 아닙니다.');
      else if (!c.name || String(c.name).trim() === '') errs.push((i + 1) + '번째 업체에 업체명이 없습니다.');
    });
    if (data.settings != null && typeof data.settings !== 'object') errs.push('settings가 객체가 아닙니다.');
    ['favorites', 'history', 'log'].forEach(function (k) {
      if (data[k] != null && !Array.isArray(data[k])) errs.push(k + '가 배열이 아닙니다.');
    });
    return errs;
  }
  function previewRestore(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var box = $('restorePreview');
      box.hidden = false;
      var data;
      try { data = JSON.parse(String(reader.result)); }
      catch (e) { box.innerHTML = '<p class="bad" style="margin:0">JSON 파일을 읽을 수 없습니다.</p>'; return; }
      var vErrs = validateBackup(data);
      if (vErrs.length) {
        box.innerHTML = '<p class="bad" style="margin:0">이 백업 파일을 복원할 수 없습니다.</p><ul>' +
          vErrs.map(function (e) { return '<li class="bad">' + esc(e) + '</li>'; }).join('') + '</ul>';
        return;
      }
      pendingRestore = data;
      box.innerHTML = '<b>' + esc(file.name) + '</b> 확인 — 업체 <b>' + data.companies.length + '개</b> · 즐겨찾기 ' +
        (data.favorites || []).length + '개 · 이력 ' + (data.history || []).length + '개' +
        '<div class="muted" style="margin-top:4px">백업 시각: ' + esc(fmtKstShort(data.exportedAt)) + ' · 지금 데이터를 이 백업으로 바꿉니다.</div>' +
        '<div class="btn-row"><button type="button" class="btn btn-primary" id="applyRestore">이 백업으로 복원</button>' +
        '<button type="button" class="btn" id="cancelRestore">취소</button></div>';
      $('applyRestore').addEventListener('click', function () {
        state.companies = pendingRestore.companies.map(normalizeCompany);
        state.settings = Object.assign(freshState().settings, pendingRestore.settings || {});
        sessionAiKey = ''; // 복원된 키는 다음 사용 시 난독화 형태로 마이그레이션된다
        state.favorites = Array.isArray(pendingRestore.favorites) ? pendingRestore.favorites : [];
        state.history = Array.isArray(pendingRestore.history) ? pendingRestore.history : [];
        state.log = Array.isArray(pendingRestore.log) ? pendingRestore.log : [];
        state.source = 'restore';
        state.map = { companyId: null, radius: 1000 };
        save();
        renderAll();
        applySettingsToInputs();
        box.innerHTML = '<p class="ok" style="margin:0">복원했습니다. 업체 ' + state.companies.length + '개를 불러왔습니다.</p>';
        pendingRestore = null;
        toast('백업에서 복원했습니다.');
      });
      $('cancelRestore').addEventListener('click', function () {
        pendingRestore = null; box.hidden = true;
      });
    };
    reader.readAsText(file);
  }

  function confirmReset() {
    var box = $('restorePreview');
    box.hidden = false;
    box.innerHTML = '<b>업체 · 활동 데이터를 샘플 18곳으로 되돌릴까요?</b>' +
      '<div class="muted" style="margin-top:4px">현재 업체 목록·영업활동 체크·최근 기록이 사라집니다. 즐겨찾기·생성 이력·매장 정보는 유지됩니다. 필요하면 먼저 JSON 백업을 받아 두세요.</div>' +
      '<div class="btn-row"><button type="button" class="btn danger" id="applyReset">초기화 실행</button>' +
      '<button type="button" class="btn" id="cancelReset">취소</button></div>';
    $('applyReset').addEventListener('click', function () {
      state.companies = clone(SAMPLE.companies).map(normalizeCompany);
      state.log = [];
      state.source = 'sample';
      state.map = { companyId: null, radius: 1000 };
      save(); renderAll();
      box.hidden = true;
      toast('샘플 데이터로 초기화했습니다.');
    });
    $('cancelReset').addEventListener('click', function () { box.hidden = true; });
  }

  /* ---------- 모드 2 렌더 묶음 ---------- */
  function renderMode2() {
    renderDataChip();
    renderKpis();
    renderFilters();
    renderList();
    if (state.view.sub === 'map') renderMap();
    if (state.view.sub === 'team') { renderTeams(); renderActivitySelect(); }
  }
  function renderAll() {
    renderDataChip();
    renderKpis();
    renderFilters();
    renderList();
    renderTeams();
    renderActivitySelect();
    if (state.view.sub === 'map') renderMap();
    renderHistory();
    renderFavorites();
  }

  function applySettingsToInputs() {
    var s = state.settings;
    $('stName').value = s.storeName || '';
    $('stManager').value = s.manager || '';
    $('stPhone').value = s.phone || '';
    $('stOptout').value = s.optout || '';
    $('aiKey').value = getAiKey();
    $('aiModel').value = s.aiModel || 'gemini-3.5-flash-lite';
    $('goalInput').value = s.goal || 85;
  }

  /* =========================================================================
     초기화 · 이벤트
     ========================================================================= */
  function init() {
    tickClock();
    setInterval(tickClock, 30000);

    // 모드 전환
    $$('.mode-tab').forEach(function (b) {
      b.addEventListener('click', function () { setMode(num(b.getAttribute('data-mode'))); });
    });
    $$('.mobile-tabbar button').forEach(function (b) {
      b.addEventListener('click', function () { setMode(num(b.getAttribute('data-mode'))); });
    });
    $$('.sub-tab').forEach(function (b) {
      b.addEventListener('click', function () { setSub(b.getAttribute('data-sub')); });
    });

    initMode1();
    applySettingsToInputs();

    // 목록 필터
    ['companySearch', 'statusFilter', 'teamFilter'].forEach(function (id) {
      $(id).addEventListener('input', renderList);
      $(id).addEventListener('change', renderList);
    });

    // 목표
    $('goalInput').addEventListener('change', function () {
      var v = Math.max(10, Math.min(100, Math.round(num($('goalInput').value, 85))));
      state.settings.goal = v;
      $('goalInput').value = v;
      save(); renderKpis(); renderTeams();
    });

    // 지도
    $('mapCompany').addEventListener('change', function () {
      state.map.companyId = $('mapCompany').value;
      state.map.sel = null;
      save(); renderMap();
    });
    $('radiusRow').addEventListener('click', function (e) {
      var b = e.target.closest('[data-radius]');
      if (!b) return;
      state.map.radius = num(b.getAttribute('data-radius'), 1000);
      state.map.sel = null;
      save(); renderMap();
    });
    $('mapContainer').addEventListener('click', function (e) {
      var b = e.target.closest('[data-uplus]');
      if (b) { selectPin('uplus', num(b.getAttribute('data-uplus'))); return; }
      var pin = e.target.closest('[data-comp]');
      if (pin) { selectPin('comp', num(pin.getAttribute('data-comp'))); return; }
    });
    $('mapContainer').addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var b = e.target.closest('[data-uplus]');
      if (b) { e.preventDefault(); selectPin('uplus', num(b.getAttribute('data-uplus'))); return; }
      var pin = e.target.closest('[data-comp]');
      if (pin) { e.preventDefault(); selectPin('comp', num(pin.getAttribute('data-comp'))); }
    });
    $('uplusList').addEventListener('click', function (e) {
      var b = e.target.closest('[data-uplus-card]');
      if (b) selectPin('uplus', num(b.getAttribute('data-uplus-card')));
    });
    $('ktList').addEventListener('click', function (e) {
      var b = e.target.closest('[data-comp-card]');
      if (b) selectPin('comp', num(b.getAttribute('data-comp-card')));
    });
    $('sktList').addEventListener('click', function (e) {
      var b = e.target.closest('[data-comp-card]');
      if (b) selectPin('comp', num(b.getAttribute('data-comp-card')));
    });
    // 통신사별 토글 — LG유플러스 · KT · SKT 각각 독립해서 켜고 끈다. 기본은 LG유플러스만 켜짐.
    function carrierToggleHandler(key) {
      return function () {
        var on = key === 'LGU' ? !showBranches() : !showCarrier(key);
        if (key === 'LGU') state.settings.showUplus = on; else setCarrier(key, on);
        // 끈 통신사의 매장을 골라 둔 상태라면 상세 카드를 닫는다.
        var s = currentSel();
        if (!on && s) {
          if (s.kind === 'uplus' && key === 'LGU') state.map.sel = null;
          if (s.kind === 'comp' && key !== 'LGU') {
            var company = mapCompany();
            var picked = company && company.competitors[s.idx];
            if (picked && carrierOf(picked) === key) state.map.sel = null;
          }
        }
        save();
        renderMap();
        var label = key === 'LGU' ? 'LG유플러스 지점' : key + ' 매장';
        toast(label + (on ? '을 지도에 표시합니다.' : '을 지도에서 숨겼습니다.'));
      };
    }
    $('uplusToggle').addEventListener('click', carrierToggleHandler('LGU'));
    $('ktToggle').addEventListener('click', carrierToggleHandler('KT'));
    $('sktToggle').addEventListener('click', carrierToggleHandler('SKT'));

    // 영업활동
    $('activityCompany').addEventListener('change', renderChecks);
    $('activityChecks').addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (b) toggleActivity(b.getAttribute('data-act'));
    });

    // 데이터
    $('csvDownloadBtn').addEventListener('click', function () {
      download('법인타겟_업체목록_' + todayStamp() + '.csv', '\uFEFF' + buildCsv(), 'text/csv;charset=utf-8');
      toast('CSV 파일을 내려받았습니다.');
    });
    $('csvCopyBtn').addEventListener('click', function () {
      copyText(buildCsv()).then(function () { toast('CSV를 복사했습니다. 엑셀에 붙여넣으세요.'); }).catch(function (err) { toast(err.message); });
    });
    $('uploadFile').addEventListener('change', function () {
      handleUpload(this.files && this.files[0]);
      this.value = '';
    });
    $('backupBtn').addEventListener('click', backupJson);
    $('restoreFile').addEventListener('change', function () {
      if (this.files && this.files[0]) previewRestore(this.files[0]);
      this.value = '';
    });
    $('resetBtn').addEventListener('click', confirmReset);

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (state.view.mode === 2 && state.view.sub === 'map') renderMap();
      }, 200);
    });

    // 초기 모드·탭 복원
    if (state.view.mode === 2) setMode(2, { silent: true, keepScroll: true });
    setSub(state.view.sub || 'list');
    renderAll();
    renderMode2();
    renderMap();
    if (!storageOK) toast('브라우저 저장소를 쓸 수 없어 이번 실행에만 유지됩니다.');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
