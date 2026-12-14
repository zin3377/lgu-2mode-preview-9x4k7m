/* =============================================================================
   admin.js — 관리자 화면 (2안 · 서버형 풀패키지) / 테스트 링크용 정적 빌드

   이 파일은 두 가지로 동작합니다.
   1) static 모드(기본, GitHub Pages 테스트 링크): /api 서버가 없으므로 아래 SEED의
      샘플 데이터를 localStorage('lgu.plan1.admin.v1')에 담아 쓰는 모의 API로 동작합니다.
      → 가이드·상품표·템플릿·업체·경쟁매장·사용자·설정이 모두 렌더링되고 수정·저장됩니다.
   2) server 모드(<meta name="lgu-api-mode" content="server">): 실제 /api로 붙습니다.

   메인 화면 연동: 주간 목표 %와 AI 모델·키는 메인 화면과 같은 저장소
   ('lgu.plan1.v1' → state.settings)를 함께 고칩니다. 관리자에서 저장한 목표가
   모드②의 '주간 목표 대비'에 바로 반영됩니다.
   ============================================================================= */
(function () {
  'use strict';

  var SEED =   {
  "v": 1,
  "guides": [
   {
    "scenario_id": "plan-change",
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
    "ucrm_checks": [
     "현재 요금제와 월 사용량(데이터·통화·문자) 확인",
     "최근 3개월 요금 내역 확인",
     "약정 잔여 기간과 위약금 확인"
    ],
    "process": [
     "UCRM에서 현재 요금제와 사용 패턴 확인",
     "사용량에 맞는 하위·동급 요금제 2개 비교 안내",
     "변경 후 예상 요금과 유의사항 설명",
     "고객 동의 후 요금제 변경 처리"
    ],
    "guide_text": "지금 쓰시는 요금제보다 사용량에 맞는 요금제로 바꾸면 매달 요금을 줄일 수 있어요. 데이터 사용량을 먼저 확인하고 딱 맞는 요금제를 골라드릴게요.",
    "subscription_checks": [
     "데이터 사용량 대비 요금제 적정 여부",
     "부가서비스 중복 가입 여부",
     "요금제 변경 가능 시점"
    ],
    "products": [
     "5G 스탠다드 요금제",
     "LTE 든든 요금제"
    ],
    "cautions": [
     "약정 기간 중 변경 시 혜택이 달라질 수 있으니 변경 전 약정 조건을 꼭 확인하세요",
     "요금제 변경은 다음 청구 주기부터 적용될 수 있습니다"
    ],
    "target_conditions": [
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
    "scenario_id": "bundle-discount",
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
    "ucrm_checks": [
     "인터넷·휴대폰 결합 가입 여부 확인",
     "가족 결합 가능 회선 수 확인",
     "현재 적용 중인 결합 할인 금액 확인"
    ],
    "process": [
     "UCRM에서 결합 가입 상태 확인",
     "미적용 결합 상품 안내 및 적용 조건 설명",
     "결합 신청 접수 및 적용 예정일 안내",
     "다음 달 청구서에서 할인 적용 확인"
    ],
    "guide_text": "휴대폰과 인터넷을 함께 쓰시면 결합 할인으로 매달 요금을 아낄 수 있어요. 지금 결합이 안 되어 있다면 바로 신청해드릴게요.",
    "subscription_checks": [
     "결합 대상 회선 수",
     "결합 할인 적용 여부",
     "가족 결합 가능 여부"
    ],
    "products": [
     "U+ 투게더 결합",
     "가족 결합 할인"
    ],
    "cautions": [
     "결합 할인은 대표 회선과 가족 회선 조건을 모두 충족해야 적용됩니다",
     "결합 해지 시 할인도 함께 종료될 수 있습니다"
    ],
    "target_conditions": [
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
    "scenario_id": "cancel-defense",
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
    "ucrm_checks": [
     "해지 사유 확인 (요금·품질·서비스·이사 등)",
     "약정 잔여 기간과 위약금 확인",
     "최근 요금 납부 내역과 연체 여부 확인",
     "결합 상품 가입 현황 확인",
     "최근 상담 이력 확인"
    ],
    "process": [
     "해지 사유를 먼저 충분히 청취",
     "사유별 유지 혜택 안내 (요금 부담이면 요금제·결합 조정 제안)",
     "고객이 원하는 조건이 있으면 가능한 범위에서 조정 제안",
     "유지 의사가 없으면 해지 절차와 위약금 안내 후 해지 유보 처리"
    ],
    "guide_text": "해지를 고민하시는 이유를 먼저 듣고, 그 이유에 맞는 해결책을 찾아드리는 게 먼저예요. 요금 때문이라면 요금제를 낮추거나 결합 할인을 적용해서 부담을 줄여드릴 수 있어요.",
    "subscription_checks": [
     "약정 만료까지 남은 기간",
     "위약금 발생 여부와 금액",
     "유지 시 제공 가능한 혜택"
    ],
    "products": [
     "5G 스탠다드 요금제",
     "U+ 투게더 결합"
    ],
    "cautions": [
     "해지 방어 과정에서 고객 의사에 반하는 강요성 유지는 하지 마세요",
     "위약금과 해지 절차는 고객이 요청하면 정확히 안내해야 합니다"
    ],
    "target_conditions": [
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
    "scenario_id": "device-change",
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
    "ucrm_checks": [
     "현재 기기 사용 기간 확인 (24개월 이상 여부)",
     "할부 잔여금 확인",
     "기기변경 지원금·공시지원금 확인"
    ],
    "process": [
     "UCRM에서 기기 사용 기간과 할부 잔금 확인",
     "변경 희망 기종과 지원금 안내",
     "기존 기기 반납·보상 조건 설명",
     "개통 일정 조율 및 변경 처리"
    ],
    "guide_text": "지금 쓰시는 폰을 바꾸실 때 남은 할부금과 받을 수 있는 지원금을 먼저 확인해드릴게요. 원하시는 기종이 있으면 조건을 비교해서 안내해드릴게요.",
    "subscription_checks": [
     "기기 사용 기간",
     "할부 잔여금",
     "지원금 적용 가능 여부"
    ],
    "products": [
     "갤럭시 S 시리즈",
     "아이폰 시리즈"
    ],
    "cautions": [
     "할부 잔금이 남아 있으면 기기 변경 시 잔금을 정산해야 합니다",
     "공시지원금과 선택약정 중 유리한 쪽을 비교해 안내하세요"
    ],
    "target_conditions": [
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
    "scenario_id": "corp-plan",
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
    "ucrm_checks": [
     "법인 가입 자격(사업자등록증) 확인",
     "회선 수와 사용 패턴 확인",
     "법인 전용 요금제·할인 조건 확인"
    ],
    "process": [
     "법인 정보와 필요 회선 수 확인",
     "법인 전용 요금제와 회선별 혜택 안내",
     "견적서 제공 및 가입 서류 안내",
     "개통 일정 조율"
    ],
    "guide_text": "직원 수에 맞는 법인 요금제를 안내해드릴게요. 회선을 묶으면 요금도 줄고 관리도 한 번에 할 수 있어요.",
    "subscription_checks": [
     "법인 가입 가능 여부",
     "필요 회선 수",
     "법인 할인 적용 조건"
    ],
    "products": [
     "법인 5G 요금제",
     "법인 결합 상품"
    ],
    "cautions": [
     "법인 가입에는 사업자등록증 등 서류가 필요합니다",
     "회선 추가·변경 조건을 가입 전에 안내하세요"
    ],
    "target_conditions": [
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
  ],
  "templates": [
   {
    "id": "t1",
    "name": "기본 안내 (정중형)",
    "tone": "formal",
    "body": "안녕하세요, {고객명} 고객님. LG유플러스입니다.\n{혜택}\n{대상조건}\n{안내}\n문의사항은 {담당자}에게 연락 주세요. 감사합니다."
   },
   {
    "id": "t2",
    "name": "기본 안내 (간결형)",
    "tone": "concise",
    "body": "[LG유플러스] {혜택} {대상조건} {안내} 문의: {담당자}"
   },
   {
    "id": "t3",
    "name": "기본 안내 (안내형)",
    "tone": "guide",
    "body": "안녕하세요, LG유플러스입니다.\n{혜택}\n{대상조건}\n안내해 드릴게요. {안내}\n궁금하신 점은 {담당자}에게 문의해 주세요."
   }
  ],
  "users": [
   {
    "id": "u1",
    "username": "admin",
    "name": "관리자",
    "role": "admin",
    "team": "본사"
   },
   {
    "id": "u2",
    "username": "sales1",
    "name": "김영업",
    "role": "sales",
    "team": "광주팀"
   },
   {
    "id": "u3",
    "username": "partner1",
    "name": "이파트너",
    "role": "partner",
    "team": "부산팀"
   }
  ],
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
    "contract_end": "2027-03",
    "lines": "인터넷 1 · 폰 12",
    "stage": "제안·견적",
    "place_registered": true,
    "local_rank": 3,
    "blog_top_count": 5,
    "blog_rank": 2,
    "lat": 35.17768,
    "lng": 126.829466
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
    "contract_end": "2026-12",
    "lines": "인터넷 2 · 폰 8",
    "stage": "초기접촉",
    "place_registered": true,
    "local_rank": 5,
    "blog_top_count": 3,
    "blog_rank": 4,
    "lat": 35.220104,
    "lng": 126.844729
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
    "contract_end": "2028-06",
    "lines": "기업인터넷 3 · 폰 42",
    "stage": "계약검토",
    "place_registered": true,
    "local_rank": 18,
    "blog_top_count": 1,
    "blog_rank": 12,
    "lat": 37.500822,
    "lng": 127.03696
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
    "contract_end": "무약정",
    "lines": "인터넷 1 · 폰 5",
    "stage": "초기접촉",
    "place_registered": true,
    "local_rank": 2,
    "blog_top_count": 8,
    "blog_rank": 1,
    "lat": 37.554379,
    "lng": 126.922767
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
    "contract_end": "2027-05",
    "lines": "인터넷 1 · 폰 4",
    "stage": "제안·견적",
    "place_registered": true,
    "local_rank": 4,
    "blog_top_count": 4,
    "blog_rank": 3,
    "lat": 35.162765,
    "lng": 129.162796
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
    "contract_end": "2027-02",
    "lines": "인터넷 1 · 폰 7",
    "stage": "계약완료",
    "place_registered": true,
    "local_rank": 6,
    "blog_top_count": 2,
    "blog_rank": 5,
    "lat": 35.157137,
    "lng": 129.059812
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
    "contract_end": "2027-09",
    "lines": "인터넷 2 · 폰 15",
    "stage": "제안·견적",
    "place_registered": false,
    "local_rank": null,
    "blog_top_count": 0,
    "blog_rank": null,
    "lat": 37.382302,
    "lng": 126.656254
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
    "contract_end": "2026-12",
    "lines": "인터넷 1 · 폰 9",
    "stage": "계약검토",
    "place_registered": true,
    "local_rank": 14,
    "blog_top_count": 1,
    "blog_rank": 9,
    "lat": 37.507315,
    "lng": 126.719829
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
    "contract_end": "무약정",
    "lines": "인터넷 1 · 폰 3",
    "stage": "초기접촉",
    "place_registered": true,
    "local_rank": 1,
    "blog_top_count": 2,
    "blog_rank": 2,
    "lat": 35.8583,
    "lng": 128.6286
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
    "contract_end": "2027-04",
    "lines": "인터넷 2 · 폰 11",
    "stage": "계약검토",
    "place_registered": true,
    "local_rank": 3,
    "blog_top_count": 6,
    "blog_rank": 2,
    "lat": 35.819022,
    "lng": 128.537173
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
    "contract_end": "미확인",
    "lines": "인터넷 1 · 폰 2",
    "stage": "초기접촉",
    "place_registered": true,
    "local_rank": 11,
    "blog_top_count": 1,
    "blog_rank": 8,
    "lat": 36.355684,
    "lng": 127.342605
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
    "contract_end": "2027-01",
    "lines": "인터넷 2 · 폰 14",
    "stage": "제안·견적",
    "place_registered": false,
    "local_rank": null,
    "blog_top_count": 0,
    "blog_rank": null,
    "lat": 36.350385,
    "lng": 127.384633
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
    "contract_end": "2026-12",
    "lines": "인터넷 1 · 폰 6",
    "stage": "계약완료",
    "place_registered": true,
    "local_rank": 7,
    "blog_top_count": 3,
    "blog_rank": 4,
    "lat": 35.539986,
    "lng": 129.336908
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
    "contract_end": "2027-07",
    "lines": "인터넷 1 · 폰 5",
    "stage": "제안·견적",
    "place_registered": true,
    "local_rank": 16,
    "blog_top_count": 0,
    "blog_rank": null,
    "lat": 35.5355,
    "lng": 129.3205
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
    "contract_end": "무약정",
    "lines": "인터넷 1 · 폰 4",
    "stage": "초기접촉",
    "place_registered": true,
    "local_rank": 2,
    "blog_top_count": 4,
    "blog_rank": 3,
    "lat": 37.25069,
    "lng": 127.071691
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
    "contract_end": "2027-08",
    "lines": "인터넷 1 · 폰 3",
    "stage": "계약검토",
    "place_registered": false,
    "local_rank": null,
    "blog_top_count": 0,
    "blog_rank": null,
    "lat": 37.263335,
    "lng": 127.030205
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
    "contract_end": "2027-06",
    "lines": "인터넷 3 · 폰 22",
    "stage": "계약완료",
    "place_registered": true,
    "local_rank": 9,
    "blog_top_count": 2,
    "blog_rank": 6,
    "lat": 37.366234,
    "lng": 127.108114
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
    "contract_end": "2026-12",
    "lines": "인터넷 1 · 폰 6",
    "stage": "제안·견적",
    "place_registered": false,
    "local_rank": null,
    "blog_top_count": 0,
    "blog_rank": null,
    "lat": 35.227613,
    "lng": 128.677627
   }
  ],
  "competitors": {
   "c01": [
    {
     "id": "m1",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 수완점",
     "lat": 35.175993,
     "lng": 126.830035,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "결합·인터넷 상담",
     "address": "광주 광산구 목련로 310-23"
    },
    {
     "id": "m2",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 수완대리점",
     "lat": 35.185223,
     "lng": 126.826493,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "U+ 가입·기변",
     "address": "광주 광산구 수완로9번길 34-4"
    },
    {
     "id": "m3",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 하남점",
     "lat": 35.176093,
     "lng": 126.798073,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "기업 인터넷 상담",
     "address": "광주 광산구 손재로110번길 21"
    },
    {
     "id": "m4",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 하남역점",
     "lat": 35.123156,
     "lng": 126.804794,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "법인 상담",
     "address": "광주 광산구 서도산길50번길"
    },
    {
     "id": "m5",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m6",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m7",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m8",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m9",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m10",
     "kind": "competitor",
     "branch_type": "",
     "name": "KT 하남역점",
     "lat": 35.237624,
     "lng": 126.864388,
     "rating": 3.8,
     "reviews": 118,
     "hours": "10:00-19:30",
     "recent": "사은품 증정 이벤트",
     "address": "광주 광산구 삼소로270번길"
    }
   ],
   "c02": [
    {
     "id": "m11",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 첨단점",
     "lat": 35.21581,
     "lng": 126.849006,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "U+ 가입·기변",
     "address": "광주 북구 첨단강변로99번길 66"
    },
    {
     "id": "m12",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 첨단대리점",
     "lat": 35.228453,
     "lng": 126.845749,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "기업 인터넷 상담",
     "address": "광주 북구 첨단과기로"
    },
    {
     "id": "m13",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 용두점",
     "lat": 35.219875,
     "lng": 126.819415,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "법인 상담",
     "address": "광주 북구 비아로62번길 12"
    },
    {
     "id": "m14",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m15",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m16",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m17",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m18",
     "kind": "competitor",
     "branch_type": "",
     "name": "알뜰폰 용두점",
     "lat": 35.210595,
     "lng": 126.885255,
     "rating": 4.2,
     "reviews": 164,
     "hours": "10:00-19:00",
     "recent": "신규 매장 오픈 안내",
     "address": "광주 북구 양산로71번길"
    }
   ],
   "c03": [
    {
     "id": "m19",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 강남점",
     "lat": 37.497856,
     "lng": 127.036795,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "기업 인터넷 상담",
     "address": "서울 강남구 논현로81길 13"
    },
    {
     "id": "m20",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 강남대리점",
     "lat": 37.507771,
     "lng": 127.036703,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "법인 상담",
     "address": "서울 강남구 봉은사로38길 12"
    },
    {
     "id": "m21",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 선릉점",
     "lat": 37.506074,
     "lng": 127.004941,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "결합·인터넷 상담",
     "address": "서울 강남구 신반포로 200, A-138호"
    },
    {
     "id": "m22",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 선릉역점",
     "lat": 37.457208,
     "lng": 126.987152,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "U+ 가입·기변",
     "address": "서울 강남구 과천대로"
    },
    {
     "id": "m23",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m24",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m25",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m26",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m27",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m28",
     "kind": "competitor",
     "branch_type": "",
     "name": "KT 선릉역점",
     "lat": 37.542912,
     "lng": 127.098533,
     "rating": 3.9,
     "reviews": 118,
     "hours": "10:00-21:00",
     "recent": "신규 개통 이벤트 진행 중",
     "address": "서울 강남구 아차산로69길 20"
    }
   ],
   "c04": [
    {
     "id": "m29",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 홍대점",
     "lat": 37.551789,
     "lng": 126.922855,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "법인 상담",
     "address": "서울 마포구 와우산로19길 6-11"
    },
    {
     "id": "m30",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 홍대대리점",
     "lat": 37.561897,
     "lng": 126.924955,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "결합·인터넷 상담",
     "address": "서울 마포구 동교로38길 12"
    },
    {
     "id": "m31",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 합정점",
     "lat": 37.564366,
     "lng": 126.893699,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "U+ 가입·기변",
     "address": "서울 마포구 증산로"
    },
    {
     "id": "m32",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m33",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m34",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m35",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m36",
     "kind": "competitor",
     "branch_type": "",
     "name": "알뜰폰 합정점",
     "lat": 37.532285,
     "lng": 126.95202,
     "rating": 4.3,
     "reviews": 164,
     "hours": "09:30-19:00",
     "recent": "사은품 증정 이벤트",
     "address": "서울 마포구 원효로 74"
    }
   ],
   "c05": [
    {
     "id": "m37",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 해운대점",
     "lat": 35.160042,
     "lng": 129.163069,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "결합·인터넷 상담",
     "address": "부산 해운대구 해운대해변로 1410-26"
    },
    {
     "id": "m38",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 해운대대리점",
     "lat": 35.172256,
     "lng": 129.166618,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "U+ 가입·기변",
     "address": "부산 해운대구 좌동순환로 65"
    },
    {
     "id": "m39",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 센텀점",
     "lat": 35.176842,
     "lng": 129.138488,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "기업 인터넷 상담",
     "address": "부산 해운대구 해운대로383번길"
    },
    {
     "id": "m40",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 센텀역점",
     "lat": 35.137585,
     "lng": 129.099928,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "법인 상담",
     "address": "부산 해운대구 수영로 311"
    },
    {
     "id": "m41",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m42",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m43",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m44",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m45",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m46",
     "kind": "competitor",
     "branch_type": "",
     "name": "KT 센텀역점",
     "lat": 35.178377,
     "lng": 129.242434,
     "rating": 4.0,
     "reviews": 118,
     "hours": "10:00-19:00",
     "recent": "공시지원금 상향 안내",
     "address": "부산 해운대구 부산광역시"
    }
   ],
   "c06": [
    {
     "id": "m47",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 서면점",
     "lat": 35.156051,
     "lng": 129.057975,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "U+ 가입·기변",
     "address": "부산 부산진구 서면로 60"
    },
    {
     "id": "m48",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 서면대리점",
     "lat": 35.163884,
     "lng": 129.064943,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "기업 인터넷 상담",
     "address": "부산 부산진구 중앙대로 818"
    },
    {
     "id": "m49",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 전포점",
     "lat": 35.175809,
     "lng": 129.03725,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "법인 상담",
     "address": "부산 부산진구 당감로109번길"
    },
    {
     "id": "m50",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m51",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m52",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m53",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m54",
     "kind": "competitor",
     "branch_type": "",
     "name": "알뜰폰 전포점",
     "lat": 35.125002,
     "lng": 129.075866,
     "rating": 4.4,
     "reviews": 164,
     "hours": "10:00-20:00",
     "recent": "신규 개통 이벤트 진행 중",
     "address": "부산 부산진구 우암로 190-15"
    }
   ],
   "c07": [
    {
     "id": "m55",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 송도점",
     "lat": 37.381992,
     "lng": 126.655983,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "기업 인터넷 상담",
     "address": "인천 연수구 송도국제대로 150"
    },
    {
     "id": "m56",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 송도대리점",
     "lat": 37.387476,
     "lng": 126.663672,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "법인 상담",
     "address": "인천 연수구 송도과학로27번길 55"
    },
    {
     "id": "m57",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 캠퍼스타운점",
     "lat": 37.403271,
     "lng": 126.641647,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "결합·인터넷 상담",
     "address": "인천 연수구 신송로 248"
    },
    {
     "id": "m58",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 캠퍼스타운역점",
     "lat": 37.378589,
     "lng": 126.583092,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "U+ 가입·기변",
     "address": "인천 연수구 연수구"
    },
    {
     "id": "m59",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m60",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m61",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m62",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m63",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m64",
     "kind": "competitor",
     "branch_type": "",
     "name": "KT 캠퍼스타운역점",
     "lat": 37.367385,
     "lng": 126.738318,
     "rating": 4.1,
     "reviews": 118,
     "hours": "09:30-19:00",
     "recent": "신규 매장 오픈 안내",
     "address": "인천 연수구 봉화로"
    }
   ],
   "c08": [
    {
     "id": "m65",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 부평점",
     "lat": 37.507315,
     "lng": 126.719829,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "법인 상담",
     "address": "인천 부평구 길주로520"
    },
    {
     "id": "m66",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 부평대리점",
     "lat": 37.511259,
     "lng": 126.729973,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "결합·인터넷 상담",
     "address": "인천 부평구 굴포로"
    },
    {
     "id": "m67",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 산곡점",
     "lat": 37.530647,
     "lng": 126.709936,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "U+ 가입·기변",
     "address": "인천 부평구 봉오대로555번길5 효성동 78-1"
    },
    {
     "id": "m68",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m69",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m70",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m71",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m72",
     "kind": "competitor",
     "branch_type": "",
     "name": "알뜰폰 산곡점",
     "lat": 37.474938,
     "lng": 126.717639,
     "rating": 4.5,
     "reviews": 164,
     "hours": "10:00-19:30",
     "recent": "공시지원금 상향 안내",
     "address": "인천 부평구 만월북로112번길"
    }
   ],
   "c09": [
    {
     "id": "m73",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 범어점",
     "lat": 35.855558,
     "lng": 128.622055,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "결합·인터넷 상담",
     "address": "대구 수성구 범어천로 97"
    },
    {
     "id": "m74",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 범어대리점",
     "lat": 35.859795,
     "lng": 128.637616,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "U+ 가입·기변",
     "address": "대구 수성구 달구벌대로501길 11"
    },
    {
     "id": "m75",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 만촌점",
     "lat": 35.882741,
     "lng": 128.622347,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "기업 인터넷 상담",
     "address": "대구 수성구 아양로14길"
    },
    {
     "id": "m76",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 만촌역점",
     "lat": 35.875963,
     "lng": 128.561314,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "법인 상담",
     "address": "대구 수성구 문화로 261"
    },
    {
     "id": "m77",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m78",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m79",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m80",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m81",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m82",
     "kind": "competitor",
     "branch_type": "",
     "name": "KT 만촌역점",
     "lat": 35.816628,
     "lng": 128.692142,
     "rating": 4.2,
     "reviews": 118,
     "hours": "10:00-20:00",
     "recent": "사은품 증정 이벤트",
     "address": "대구 수성구 욱수길"
    }
   ],
   "c10": [
    {
     "id": "m83",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 상인점",
     "lat": 35.818021,
     "lng": 128.53586,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "U+ 가입·기변",
     "address": "대구 달서구 월배로 202"
    },
    {
     "id": "m84",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 상인대리점",
     "lat": 35.820451,
     "lng": 128.546258,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "기업 인터넷 상담",
     "address": "대구 달서구 송현로7길 26"
    },
    {
     "id": "m85",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 월배점",
     "lat": 35.846048,
     "lng": 128.537421,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "법인 상담",
     "address": "대구 달서구 와룡로 150"
    },
    {
     "id": "m86",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m87",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m88",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m89",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m90",
     "kind": "competitor",
     "branch_type": "",
     "name": "알뜰폰 월배점",
     "lat": 35.791898,
     "lng": 128.516167,
     "rating": 4.6,
     "reviews": 164,
     "hours": "10:00-21:00",
     "recent": "신규 매장 오픈 안내",
     "address": "대구 달서구 인흥3길"
    }
   ],
   "c11": [
    {
     "id": "m91",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 유성점",
     "lat": 36.354357,
     "lng": 127.340383,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "기업 인터넷 상담",
     "address": "대전 유성구 계룡로87번길 3"
    },
    {
     "id": "m92",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 유성대리점",
     "lat": 36.357459,
     "lng": 127.352347,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "법인 상담",
     "address": "대전 유성구 문화원로146번길 7-14"
    },
    {
     "id": "m93",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 구암점",
     "lat": 36.380494,
     "lng": 127.348522,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "결합·인터넷 상담",
     "address": "대전 유성구 가정로"
    },
    {
     "id": "m94",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 구암역점",
     "lat": 36.393256,
     "lng": 127.287558,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "U+ 가입·기변",
     "address": "대전 유성구 등산로"
    },
    {
     "id": "m95",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m96",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m97",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m98",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m99",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m100",
     "kind": "competitor",
     "branch_type": "",
     "name": "KT 구암역점",
     "lat": 36.29483,
     "lng": 127.378785,
     "rating": 4.3,
     "reviews": 118,
     "hours": "10:00-19:30",
     "recent": "신규 개통 이벤트 진행 중",
     "address": "대전 유성구 복수남로11번길"
    }
   ],
   "c12": [
    {
     "id": "m101",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 둔산점",
     "lat": 36.351543,
     "lng": 127.380531,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "법인 상담",
     "address": "대전 서구 둔산로 59"
    },
    {
     "id": "m102",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 둔산대리점",
     "lat": 36.351442,
     "lng": 127.394993,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "결합·인터넷 상담",
     "address": "대전 서구 둔산로 155"
    },
    {
     "id": "m103",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 탄방점",
     "lat": 36.374744,
     "lng": 127.395791,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "U+ 가입·기변",
     "address": "대전 서구 엑스포로123번길"
    },
    {
     "id": "m104",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m105",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m106",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m107",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m108",
     "kind": "competitor",
     "branch_type": "",
     "name": "알뜰폰 탄방점",
     "lat": 36.333801,
     "lng": 127.350949,
     "rating": 4.7,
     "reviews": 164,
     "hours": "10:00-19:00",
     "recent": "사은품 증정 이벤트",
     "address": "대전 서구 동서대로"
    }
   ],
   "c13": [
    {
     "id": "m109",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 삼산점",
     "lat": 35.540269,
     "lng": 129.333038,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "결합·인터넷 상담",
     "address": "울산 남구 왕생로72번길 19"
    },
    {
     "id": "m110",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 삼산대리점",
     "lat": 35.53654,
     "lng": 129.3443,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "U+ 가입·기변",
     "address": "울산 남구 정동로"
    },
    {
     "id": "m111",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 신정점",
     "lat": 35.560731,
     "lng": 129.35198,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "기업 인터넷 상담",
     "address": "울산 남구 염포로"
    },
    {
     "id": "m112",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 신정역점",
     "lat": 35.590956,
     "lng": 129.301912,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "법인 상담",
     "address": "울산 남구 성동길"
    },
    {
     "id": "m113",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m114",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m115",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m116",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m117",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m118",
     "kind": "competitor",
     "branch_type": "",
     "name": "KT 신정역점",
     "lat": 35.472935,
     "lng": 129.334174,
     "rating": 4.4,
     "reviews": 118,
     "hours": "10:00-21:00",
     "recent": "공시지원금 상향 안내",
     "address": "울산 남구 처용산업3길"
    }
   ],
   "c14": [
    {
     "id": "m119",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 옥동점",
     "lat": 35.536364,
     "lng": 129.316503,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "U+ 가입·기변",
     "address": "울산 남구 돋질로92번길 28"
    },
    {
     "id": "m120",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 옥동대리점",
     "lat": 35.53118,
     "lng": 129.328568,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "기업 인터넷 상담",
     "address": "울산 남구 도산로"
    },
    {
     "id": "m121",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 신정점",
     "lat": 35.556417,
     "lng": 129.34163,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "법인 상담",
     "address": "울산 남구 화합로 340"
    },
    {
     "id": "m122",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m123",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m124",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m125",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m126",
     "kind": "competitor",
     "branch_type": "",
     "name": "알뜰폰 신정점",
     "lat": 35.532281,
     "lng": 129.280778,
     "rating": 4.8,
     "reviews": 164,
     "hours": "09:30-19:00",
     "recent": "신규 개통 이벤트 진행 중",
     "address": "울산 남구 이예로"
    }
   ],
   "c15": [
    {
     "id": "m127",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 영통점",
     "lat": 37.252684,
     "lng": 127.068599,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "기업 인터넷 상담",
     "address": "수원 영통구 영통로"
    },
    {
     "id": "m128",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 영통대리점",
     "lat": 37.24842,
     "lng": 127.078861,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "법인 상담",
     "address": "수원 영통구 청명로 7"
    },
    {
     "id": "m129",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 매탄점",
     "lat": 37.265961,
     "lng": 127.096971,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "결합·인터넷 상담",
     "address": "수원 영통구 신수로"
    },
    {
     "id": "m130",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 매탄역점",
     "lat": 37.309247,
     "lng": 127.063739,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "U+ 가입·기변",
     "address": "수원 영통구 한남정맥"
    },
    {
     "id": "m131",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m132",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m133",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m134",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m135",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m136",
     "kind": "competitor",
     "branch_type": "",
     "name": "KT 매탄역점",
     "lat": 37.192594,
     "lng": 127.03268,
     "rating": 4.5,
     "reviews": 118,
     "hours": "10:00-19:00",
     "recent": "신규 매장 오픈 안내",
     "address": "수원 영통구 서부로"
    }
   ],
   "c16": [
    {
     "id": "m137",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 인계점",
     "lat": 37.265068,
     "lng": 127.029484,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "법인 상담",
     "address": "수원 팔달구 경수대로446번길 56"
    },
    {
     "id": "m138",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 인계대리점",
     "lat": 37.257669,
     "lng": 127.036097,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "결합·인터넷 상담",
     "address": "수원 팔달구 권선로766번길"
    },
    {
     "id": "m139",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 화서점",
     "lat": 37.272277,
     "lng": 127.060829,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "U+ 가입·기변",
     "address": "수원 팔달구 광교호수공원로 20"
    },
    {
     "id": "m140",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m141",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m142",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m143",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m144",
     "kind": "competitor",
     "branch_type": "",
     "name": "알뜰폰 화서점",
     "lat": 37.276333,
     "lng": 126.994963,
     "rating": 3.6,
     "reviews": 164,
     "hours": "10:00-20:00",
     "recent": "공시지원금 상향 안내",
     "address": "수원 팔달구 동말로4번길 10"
    }
   ],
   "c17": [
    {
     "id": "m145",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 정자점",
     "lat": 37.368013,
     "lng": 127.105515,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "결합·인터넷 상담",
     "address": "성남 분당구 정자일로 197"
    },
    {
     "id": "m146",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 정자대리점",
     "lat": 37.360219,
     "lng": 127.113166,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "U+ 가입·기변",
     "address": "성남 분당구 불정로77번길 1"
    },
    {
     "id": "m147",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 서현점",
     "lat": 37.372547,
     "lng": 127.138504,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "기업 인터넷 상담",
     "address": "성남 분당구 불정로376번길"
    },
    {
     "id": "m148",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 서현역점",
     "lat": 37.420094,
     "lng": 127.12661,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "법인 상담",
     "address": "성남 분당구 성남대로 997"
    },
    {
     "id": "m149",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m150",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m151",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m152",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m153",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m154",
     "kind": "competitor",
     "branch_type": "",
     "name": "KT 서현역점",
     "lat": 37.326133,
     "lng": 127.041405,
     "rating": 4.6,
     "reviews": 118,
     "hours": "09:30-19:00",
     "recent": "사은품 증정 이벤트",
     "address": "성남 분당구 한남정맥"
    }
   ],
   "c18": [
    {
     "id": "m155",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 상남점",
     "lat": 35.227613,
     "lng": 128.677627,
     "rating": null,
     "reviews": null,
     "hours": "10:00-20:00",
     "recent": "U+ 가입·기변",
     "address": "창원 성산구 용지로117번길 21"
    },
    {
     "id": "m156",
     "kind": "uplus",
     "branch_type": "대리점",
     "name": "LG유플러스 상남대리점",
     "lat": 35.220236,
     "lng": 128.683495,
     "rating": null,
     "reviews": null,
     "hours": "09:30-19:30",
     "recent": "기업 인터넷 상담",
     "address": "창원 성산구 단정로 25"
    },
    {
     "id": "m157",
     "kind": "uplus",
     "branch_type": "직영점",
     "name": "LG유플러스 가음정점",
     "lat": 35.229116,
     "lng": 128.71175,
     "rating": null,
     "reviews": null,
     "hours": "10:00-19:30",
     "recent": "법인 상담",
     "address": "창원 성산구 육교"
    },
    {
     "id": "m158",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m159",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m160",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m161",
     "kind": "competitor",
     "branch_type": "",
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
     "id": "m162",
     "kind": "competitor",
     "branch_type": "",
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
  },
  "settings": {
   "ai_provider": "gemini",
   "ai_model": "gemini-3.5-flash-lite",
   "ai_api_key": "",
   "kakao_map_api_key": "",
   "naver_client_id": "",
   "naver_client_secret": "",
   "collect_webhook_url": "",
   "weekly_goal_pct": 85
  },
  "stats": {
   "byUser": [
    {
     "username": "admin",
     "name": "관리자",
     "count": 26,
     "ai_count": 7
    },
    {
     "username": "sales1",
     "name": "김영업",
     "count": 48,
     "ai_count": 15
    },
    {
     "username": "partner1",
     "name": "이파트너",
     "count": 11,
     "ai_count": 2
    }
   ],
   "topTexts": [
    {
     "text": "[LG유플러스] 5G 스탠다드 요금제 데이터 12GB + 통화 무제한, 약정 24개월. 문의: 광주팀 김영업",
     "count": 14
    },
    {
     "text": "[LG유플러스] U+ 투게더 결합 인터넷+휴대폰 결합 시 월 최대 22,000원 할인",
     "count": 9
    },
    {
     "text": "[LG유플러스] LTE 든든 요금제 데이터 6GB + 통화 무제한, 약정 24개월",
     "count": 6
    }
   ]
  },
  "logs": [
   {
    "message": "자동 수집 완료 — 업체 18곳 중 17곳 갱신, 실패 1곳(지표 일시 오류)",
    "created_at": "2026-12-12T08:10:00+09:00"
   },
   {
    "message": "자동 수집 완료 — 업체 18곳 중 18곳 갱신, 실패 0곳",
    "created_at": "2026-12-12T07:10:00+09:00"
   },
   {
    "message": "수동 수집 완료 — 업체 18곳 중 18곳 갱신, 실패 0곳",
    "created_at": "2026-12-11T17:42:00+09:00"
   },
   {
    "message": "자동 수집 완료 — 업체 18곳 중 18곳 갱신, 실패 0곳",
    "created_at": "2026-12-11T08:10:00+09:00"
   }
  ],
  "alerts": [
   {
    "message": "(주)수완푸드 지표 수집 실패 — 다음 주기에 자동 재시도합니다",
    "created_at": "2026-12-12T08:10:00+09:00"
   },
   {
    "message": "네이버 검색 API 일일 호출 한도의 80%에 도달했습니다",
    "created_at": "2026-12-11T16:20:00+09:00"
   }
  ]
 };

  var STORE_KEY = 'lgu.plan1.admin.v1';
  var MAIN_KEY = 'lgu.plan1.v1';
  var KEY_SALT = 'lgu-plan1-ai';
  var TONE_LABEL = { formal: '정중형', concise: '간결형', guide: '안내형' };
  var ROLE_LABEL = { admin: '관리자', sales: '영업팀', partner: '파트너' };

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function splitLines(s) {
    return String(s || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function fmtKst(value) {
    if (!value) return '';
    var d = new Date(value);
    if (isNaN(d.getTime())) return String(value);
    try {
      return d.toLocaleString('ko-KR', {
        timeZone: 'Asia/Seoul', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit'
      });
    } catch (e) { return d.toLocaleString(); }
  }
  function fmtDist(m) {
    if (m == null || !isFinite(m)) return null;
    return m < 1000 ? Math.round(m) + 'm' : (m / 1000).toFixed(1) + 'km';
  }
  function haversine(aLat, aLng, bLat, bLng) {
    if ([aLat, aLng, bLat, bLng].some(function (v) { return v == null || v === '' || !isFinite(Number(v)); })) return null;
    var R = 6371000, toRad = Math.PI / 180;
    var dLat = (Number(bLat) - Number(aLat)) * toRad;
    var dLng = (Number(bLng) - Number(aLng)) * toRad;
    var s1 = Math.sin(dLat / 2), s2 = Math.sin(dLng / 2);
    var a = s1 * s1 + Math.cos(Number(aLat) * toRad) * Math.cos(Number(bLat) * toRad) * s2 * s2;
    return Math.round(2 * R * Math.asin(Math.sqrt(a)));
  }
  var toastTimer = null;
  function toast(msg) {
    var t = $('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  /* ---------- 모드 판별 ---------- */
  var MODE = (function () {
    var meta = document.querySelector('meta[name="lgu-api-mode"]');
    var attr = meta ? String(meta.getAttribute('content') || '').toLowerCase() : 'auto';
    if (attr === 'static' || attr === 'server') return attr;
    var h = location.hostname;
    if (location.protocol === 'file:' || /(^|\.)github\.io$/.test(h) ||
        /(^|\.)pages\.dev$/.test(h) || h === '127.0.0.1' || h === 'localhost') return 'static';
    return 'server';
  })();

  /* ---------- 저장소(모의 DB) ---------- */
  /* 체험용(정적) 빌드는 비밀번호를 두지 않는다. 예전 저장값에 남은 비밀번호도 지운다. */
  function stripPasswords(s) {
    var changed = false;
    if (s && Array.isArray(s.users)) {
      s.users.forEach(function (u) {
        if (u && Object.prototype.hasOwnProperty.call(u, 'password')) { delete u.password; changed = true; }
      });
    }
    return changed;
  }
  function loadStore() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && s.v === 1 && Array.isArray(s.guides) && Array.isArray(s.companies)) {
          if (stripPasswords(s)) {
            try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) { /* 저장 실패해도 메모리에서는 지워진 상태 */ }
          }
          return s;
        }
      }
    } catch (e) { /* 손상된 저장값은 샘플로 되돌린다 */ }
    return clone(SEED);
  }
  var store = loadStore();
  function saveStore() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); }
    catch (e) { toast('브라우저 저장소를 쓸 수 없어 이번 실행에만 유지됩니다.'); }
  }
  function nextId(prefix, list) {
    var max = 0;
    (list || []).forEach(function (x) {
      var n = parseInt(String(x.id || '').replace(prefix, ''), 10);
      if (isFinite(n) && n > max) max = n;
    });
    return prefix + (max + 1);
  }

  /* ---------- 메인 화면(lgu.plan1.v1) 설정 연동 ---------- */
  function readMain() {
    try {
      var s = JSON.parse(localStorage.getItem(MAIN_KEY) || 'null');
      return (s && Array.isArray(s.companies)) ? s : null;
    } catch (e) { return null; }
  }
  function writeMainSettings(patch) {
    var s = readMain();
    if (!s) return false;
    s.settings = Object.assign({}, s.settings || {}, patch);
    try { localStorage.setItem(MAIN_KEY, JSON.stringify(s)); return true; }
    catch (e) { return false; }
  }
  function obfuscateKey(k) {
    var x = '';
    for (var i = 0; i < k.length; i++) x += String.fromCharCode(k.charCodeAt(i) ^ KEY_SALT.charCodeAt(i % KEY_SALT.length));
    return 'obf1:' + btoa(x);
  }
  function deobfuscateKey(s) {
    if (!s || s.indexOf('obf1:') !== 0) return '';
    try {
      var raw = atob(s.slice(5)), out = '';
      for (var i = 0; i < raw.length; i++) out += String.fromCharCode(raw.charCodeAt(i) ^ KEY_SALT.charCodeAt(i % KEY_SALT.length));
      return out;
    } catch (e) { return ''; }
  }
  function maskOf(plain) {
    if (!plain) return '';
    var v = String(plain);
    return '****' + v.slice(-4);
  }
  // 주소→좌표에 쓸 수 있는 카카오 키(관리자가 방금 입력한 값 또는 REST 키 형식일 때만)
  function adminSettings() {
    var s = (store && store.settings) || {};
    var k = String(s.kakao_map_api_key || '').trim();
    return { kakaoKey: /^[0-9a-f]{32}$/i.test(k) ? k : '', notifyEmail: String(s.notify_email || '') };
  }
  function mainGoal() {
    var s = readMain();
    return s && s.settings && s.settings.goal != null ? s.settings.goal : null;
  }
  function mainAiModel() {
    var s = readMain();
    return s && s.settings ? (s.settings.aiModel || '') : '';
  }
  function mainAiKeyPlain() {
    var s = readMain();
    if (!s || !s.settings || !s.settings.aiKey) return '';
    var k = String(s.settings.aiKey);
    return k.indexOf('obf1:') === 0 ? deobfuscateKey(k) : k;
  }
  function renderMainLinkState() {
    var has = !!readMain();
    var chip = $('mainLinkChip');
    var state = $('mainLinkState');
    if (chip) {
      chip.textContent = has ? '메인 화면과 연동됨' : '메인 화면 미연동';
      chip.title = has
        ? '주간 목표·AI 설정을 메인 화면과 같은 저장소에 저장합니다.'
        : '메인 화면을 아직 열지 않았습니다. 메인을 한 번 열고 오면 설정이 함께 반영됩니다.';
    }
    if (state) {
      state.className = 'link-state ' + (has ? 'ok' : 'wait');
      state.textContent = has
        ? '● 연동됨 · 메인 주간 목표 ' + (mainGoal() != null ? mainGoal() + '%' : '기본값')
        : '● 메인을 한 번 열면 함께 반영됩니다';
    }
  }

  /* ---------- 모의 API ---------- */
  function fail(status, message) {
    var e = new Error(message || '요청 실패');
    e.status = status;
    return e;
  }
  function currentUser() {
    if (MODE === 'static') return { id: 1, username: 'admin', name: '관리자', role: 'admin', team: '본사' };
    var u = null;
    try { u = JSON.parse(sessionStorage.getItem('user') || 'null'); } catch (e) { u = null; }
    return u;
  }
  function maskSettings() {
    var s = store.settings || {};
    return {
      ai_provider: s.ai_provider || '',
      ai_model: s.ai_model || '',
      ai_api_key: maskOf(s.ai_api_key),
      kakao_map_api_key: maskOf(s.kakao_map_api_key),
      naver_client_id: s.naver_client_id || '',
      naver_client_secret: maskOf(s.naver_client_secret),
      collect_webhook_url: s.collect_webhook_url || '',
      weekly_goal_pct: s.weekly_goal_pct
    };
  }
  function findGuide(id) { return store.guides.filter(function (g) { return g.scenario_id === id; })[0] || null; }
  function findProduct(id) { return store.products.filter(function (p) { return p.id === id; })[0] || null; }
  function findTemplate(id) { return store.templates.filter(function (t) { return t.id === id; })[0] || null; }
  function findUser(id) { return store.users.filter(function (u) { return String(u.id) === String(id); })[0] || null; }
  function findCompany(id) { return store.companies.filter(function (c) { return String(c.id) === String(id); })[0] || null; }
  function competitorsOf(companyId) {
    var map = store.competitors || {};
    if (!map[companyId]) map[companyId] = [];
    return map[companyId];
  }

  function mockRoute(method, path, body) {
    var seg = path.replace(/^\/+|\/+$/g, '').split('/');
    var a = seg[0], b = seg[1], c = seg[2], d = seg[3];

    if (a === 'auth' && b === 'me') return { user: currentUser() };

    if (a === 'guides') {
      if (method === 'GET' && !b) return { guides: store.guides };
      if (method === 'PUT' && b) {
        var g = findGuide(decodeURIComponent(b));
        if (!g) throw fail(404, '가이드를 찾을 수 없습니다.');
        ['guide_text', 'ucrm_checks', 'process', 'cautions', 'title'].forEach(function (k) {
          if (body[k] !== undefined) g[k] = body[k];
        });
        saveStore();
        return g;
      }
    }

    if (a === 'products') {
      if (method === 'GET' && !b) return { products: store.products };
      if (method === 'POST') {
        if (!body.name) throw fail(400, '상품명은 필수입니다.');
        var p = { id: nextId('p', store.products), name: body.name, benefit: body.benefit || '', price: body.price || '', conditions: body.conditions || '' };
        store.products.push(p); saveStore(); return p;
      }
      if (method === 'PUT' && b) {
        var p2 = findProduct(decodeURIComponent(b));
        if (!p2) throw fail(404, '상품을 찾을 수 없습니다.');
        ['name', 'benefit', 'price', 'conditions'].forEach(function (k) { if (body[k] !== undefined) p2[k] = body[k]; });
        saveStore(); return p2;
      }
      if (method === 'DELETE' && b) {
        store.products = store.products.filter(function (x) { return x.id !== decodeURIComponent(b); });
        saveStore(); return { ok: true };
      }
    }

    if (a === 'templates') {
      if (method === 'GET' && !b) return { templates: store.templates };
      if (method === 'POST') {
        if (!body.name || !body.body) throw fail(400, '이름과 본문은 필수입니다.');
        var t = { id: nextId('t', store.templates), name: body.name, tone: body.tone || 'formal', body: body.body };
        store.templates.push(t); saveStore(); return t;
      }
      if (method === 'PUT' && b) {
        var t2 = findTemplate(decodeURIComponent(b));
        if (!t2) throw fail(404, '템플릿을 찾을 수 없습니다.');
        ['name', 'tone', 'body'].forEach(function (k) { if (body[k] !== undefined) t2[k] = body[k]; });
        saveStore(); return t2;
      }
      if (method === 'DELETE' && b) {
        store.templates = store.templates.filter(function (x) { return x.id !== decodeURIComponent(b); });
        saveStore(); return { ok: true };
      }
    }

    if (a === 'admin' && b === 'users') {
      if (method === 'GET' && !c) {
        return { users: store.users.map(function (u) {
          return { id: u.id, username: u.username, name: u.name, role: u.role, team: u.team };
        }) };
      }
      if (method === 'POST') {
        if (!body.username) throw fail(400, '아이디는 필수입니다.');
        if (store.users.some(function (u) { return u.username === body.username; })) throw fail(409, '이미 사용 중인 아이디입니다.');
        /* 체험용 모의 저장소: 비밀번호는 받지 않고 저장하지도 않는다. */
        var nu = { id: nextId('u', store.users), username: body.username, name: body.name || '', role: body.role || 'sales', team: body.team || '' };
        store.users.push(nu); saveStore();
        return { id: nu.id, username: nu.username, name: nu.name, role: nu.role, team: nu.team };
      }
      if (method === 'PUT' && c) {
        var u2 = findUser(decodeURIComponent(c));
        if (!u2) throw fail(404, '사용자를 찾을 수 없습니다.');
        var admins = store.users.filter(function (x) { return x.role === 'admin'; });
        if (u2.role === 'admin' && body.role && body.role !== 'admin' && admins.length <= 1) {
          throw fail(400, '마지막 관리자는 역할을 바꿀 수 없습니다.');
        }
        ['username', 'name', 'role', 'team'].forEach(function (k) { if (body[k] !== undefined) u2[k] = body[k]; });
        /* 체험용 모의 저장소: 비밀번호 변경값은 저장하지 않는다. */
        delete u2.password;
        saveStore();
        return { id: u2.id, username: u2.username, name: u2.name, role: u2.role, team: u2.team };
      }
      if (method === 'DELETE' && c) {
        var u3 = findUser(decodeURIComponent(c));
        if (!u3) throw fail(404, '사용자를 찾을 수 없습니다.');
        var admins2 = store.users.filter(function (x) { return x.role === 'admin'; });
        if (u3.role === 'admin' && admins2.length <= 1) throw fail(400, '마지막 관리자는 삭제할 수 없습니다.');
        store.users = store.users.filter(function (x) { return String(x.id) !== String(u3.id); });
        saveStore(); return { ok: true };
      }
    }

    if (a === 'admin' && b === 'settings') {
      if (method === 'GET') return { settings: maskSettings() };
      if (method === 'PUT') {
        var s = store.settings;
        ['ai_provider', 'ai_model', 'naver_client_id', 'collect_webhook_url'].forEach(function (k) {
          if (body[k] !== undefined) s[k] = body[k];
        });
        ['ai_api_key', 'kakao_map_api_key', 'naver_client_secret'].forEach(function (k) {
          if (body[k]) s[k] = body[k];
        });
        if (body.weekly_goal_pct !== undefined && body.weekly_goal_pct !== '') s.weekly_goal_pct = Number(body.weekly_goal_pct);
        saveStore();
        return { settings: maskSettings() };
      }
    }

    if (a === 'admin' && b === 'alerts') return { alerts: store.alerts };

    if (a === 'mms' && b === 'stats') return store.stats;

    if (a === 'metrics' && b === 'collect-logs') return { logs: store.logs };
    if (a === 'metrics' && b === 'collect') {
      var now = new Date().toISOString();
      var okCount = store.companies.length;
      store.logs.unshift({ message: '수동 수집 완료 — 업체 ' + okCount + '곳 중 ' + okCount + '곳 갱신, 실패 0곳', created_at: now });
      store.logs = store.logs.slice(0, 20);
      saveStore();
      return {
        message: '수집을 실행했습니다(테스트 모드: 실제 수집 없이 결과만 기록).',
        status: 'success', collected: okCount, failed: 0, degraded: 0
      };
    }

    if (a === 'companies') {
      if (method === 'GET' && !b) return { companies: store.companies };
      if (method === 'POST' && !b) {
        if (!body.name) throw fail(400, '업체명은 필수입니다.');
        var co = Object.assign({ id: nextId('c', store.companies) }, body);
        store.companies.push(co);
        store.competitors[co.id] = [];
        saveStore(); return co;
      }
      if (method === 'PUT' && b && !c) {
        var co2 = findCompany(decodeURIComponent(b));
        if (!co2) throw fail(404, '업체를 찾을 수 없습니다.');
        Object.assign(co2, body);
        saveStore(); return co2;
      }
      if (method === 'DELETE' && b && !c) {
        var cid = decodeURIComponent(b);
        store.companies = store.companies.filter(function (x) { return String(x.id) !== cid; });
        delete store.competitors[cid];
        saveStore(); return { ok: true };
      }
      if (b && c === 'competitors') {
        var company = findCompany(decodeURIComponent(b));
        if (!company) throw fail(404, '업체를 찾을 수 없습니다.');
        var list = competitorsOf(company.id);
        if (method === 'GET' && !d) {
          var decorated = list.map(function (x) {
            var copy = Object.assign({}, x);
            copy.distance = haversine(company.lat, company.lng, x.lat, x.lng);
            return copy;
          });
          return {
            uplus: decorated.filter(function (x) { return x.kind === 'uplus'; }),
            competitors: decorated.filter(function (x) { return x.kind !== 'uplus'; })
          };
        }
        if (method === 'POST' && !d) {
          if (!body.name) throw fail(400, '매장명은 필수입니다.');
          var nc = Object.assign({ id: nextId('m', list) }, body);
          list.push(nc); saveStore(); return nc;
        }
        if (method === 'PUT' && d) {
          var m = list.filter(function (x) { return String(x.id) === String(decodeURIComponent(d)); })[0];
          if (!m) throw fail(404, '매장을 찾을 수 없습니다.');
          Object.assign(m, body); saveStore(); return m;
        }
        if (method === 'DELETE' && d) {
          store.competitors[company.id] = list.filter(function (x) { return String(x.id) !== String(decodeURIComponent(d)); });
          saveStore(); return { ok: true };
        }
      }
    }

    throw fail(404, '없는 주소입니다: ' + method + ' ' + path);
  }

  /* ---------- 실제 서버(/api) ---------- */
  function serverRequest(method, path, body) {
    var opts = { method: method || 'GET', headers: { 'Content-Type': 'application/json' } };
    var t = sessionStorage.getItem('token');
    if (t) opts.headers.Authorization = 'Bearer ' + t;
    if (body !== undefined) opts.body = JSON.stringify(body);
    return fetch(API_BASE + path, opts).then(function (res) {
      if (!res.ok) {
        return res.json().catch(function () { return {}; }).then(function (b) {
          var err = new Error(b.error || ('요청 실패 (' + res.status + ')'));
          err.status = res.status;
          if (res.status === 401) {
            sessionStorage.removeItem('token');
            sessionStorage.removeItem('user');
            window.location.href = 'index.html';
          }
          throw err;
        });
      }
      return res.json().catch(function () { return {}; });
    });
  }
  var API_BASE = '/api';

  function request(method, path, body) {
    if (MODE === 'static') {
      return new Promise(function (resolve, reject) {
        setTimeout(function () {
          try { resolve(mockRoute(method, path, body || {})); }
          catch (e) { reject(e); }
        }, 40);
      });
    }
    return serverRequest(method, path, body).catch(function (err) {
      if (err instanceof TypeError) {
        var el = $('serverAlert');
        if (el) el.hidden = false;
        var e2 = new Error('서버에 연결할 수 없습니다');
        e2.isNetwork = true;
        throw e2;
      }
      throw err;
    });
  }
  function apiGet(p) { return request('GET', p); }

  /* ---------- 모달 ---------- */
  function openModal(title, fields, onSubmit, submitLabel) {
    var root = $('modalRoot');
    root.innerHTML = '';
    var backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    var modal = document.createElement('div');
    modal.className = 'modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', title);
    var h = document.createElement('h2');
    h.textContent = title;
    modal.appendChild(h);
    var form = document.createElement('form');
    var inputs = {};
    fields.forEach(function (f) {
      var lab = document.createElement('label');
      lab.appendChild(document.createTextNode(f.label));
      var input;
      if (f.type === 'addr') {
        var wrap = document.createElement('div');
        wrap.className = 'addr-wrap';
        input = document.createElement('input');
        input.type = 'text';
        input.value = f.value != null ? f.value : '';
        input.placeholder = f.placeholder || '예: 서울 강남구 테헤란로 152';
        input.setAttribute('autocomplete', 'off');
        input._initial = String(f.value || '').trim();
        wrap.appendChild(input);
        if (f.hint) {
          var hintA = document.createElement('span');
          hintA.className = 'field-hint';
          hintA.style.marginTop = '3px';
          hintA.textContent = f.hint;
          wrap.appendChild(hintA);
        }
        var bar = document.createElement('div');
        bar.className = 'addr-bar';
        var status = document.createElement('span');
        status.className = 'addr-status idle';
        bar.appendChild(status);
        var again = document.createElement('button');
        again.type = 'button'; again.className = 'mini-btn'; again.textContent = '주소로 좌표 다시 찾기';
        bar.appendChild(again);
        wrap.appendChild(bar);
        var det = document.createElement('details');
        det.className = 'addr-detail';
        var sumEl = document.createElement('summary');
        sumEl.textContent = '상세 좌표(위경도) 직접 수정 (선택)';
        det.appendChild(sumEl);
        var grid = document.createElement('div');
        grid.className = 'addr-grid';
        var latLab = document.createElement('label');
        latLab.appendChild(document.createTextNode('위도'));
        var latIn = document.createElement('input');
        latIn.type = 'text'; latIn.value = f.lat != null ? f.lat : ''; latIn.placeholder = '예: 35.1777';
        latLab.appendChild(latIn);
        var lngLab = document.createElement('label');
        lngLab.appendChild(document.createTextNode('경도'));
        var lngIn = document.createElement('input');
        lngIn.type = 'text'; lngIn.value = f.lng != null ? f.lng : ''; lngIn.placeholder = '예: 126.8296';
        lngLab.appendChild(lngIn);
        grid.appendChild(latLab); grid.appendChild(lngLab);
        det.appendChild(grid);
        wrap.appendChild(det);
        lab.appendChild(wrap);
        form.appendChild(lab);
        inputs[f.key] = input;
        inputs.lat = latIn; inputs.lng = lngIn;

        var timer = null;
        function setStatus(kind, text) { status.className = 'addr-status ' + kind; status.textContent = text; }
        function show(r) {
          var approx = r.precision !== 'exact';
          setStatus(approx ? 'approx' : 'ok',
            (approx ? '📍 ' : '✅ ') + (r.label || input.value.trim()) +
            ' · 위도 ' + Number(r.lat).toFixed(4) + ', 경도 ' + Number(r.lng).toFixed(4) +
            (approx ? ' (시·군·구 기준 근사 — 정확한 지점은 상세 좌표에서 조정)' : (r.provider ? ' · ' + r.provider : '')));
        }
        function run() {
          var q = input.value.trim();
          if (!q) {
            input._resolved = null;
            setStatus('idle', '주소 입력 시 지도 기준점이 자동으로 설정됩니다.');
            return;
          }
          setStatus('busy', '주소 확인 중…');
          var base = null;
          try { base = typeof f.base === 'function' ? f.base() : null; } catch (e) { base = null; }
          input._busyPromise = LGUGeo.resolve(q, { kakaoKey: adminSettings().kakaoKey, base: base })
            .then(function (r) {
              input._resolved = r; input._resolvedFor = q;
              if (!input._manual) { latIn.value = Number(r.lat).toFixed(6); lngIn.value = Number(r.lng).toFixed(6); }
              show(r);
              // 지역이 비어 있으면 주소 앞부분으로 채워 준다(예: 광주 광산구).
              return r;
            })
            .catch(function (err) {
              input._resolved = null;
              setStatus('err', '⚠️ ' + (err && err.message ? err.message : '주소를 찾지 못했습니다.'));
              det.open = true;
              throw err;
            })
            .finally(function () { input._busyPromise = null; });
        }
        if (input.value.trim()) {
          if (f.lat != null && f.lng != null) {
            setStatus('idle', '저장된 좌표 ' + Number(f.lat).toFixed(4) + ', ' + Number(f.lng).toFixed(4) + ' — 주소를 고치면 자동으로 다시 찾습니다.');
          } else {
            setStatus('idle', '주소를 확인해 좌표를 설정해 주세요.');
          }
        } else {
          setStatus('idle', '주소 입력 시 지도 기준점이 자동으로 설정됩니다.');
        }
        input.addEventListener('input', function () {
          input._manual = false;
          clearTimeout(timer);
          if (!input.value.trim()) { input._resolved = null; setStatus('idle', '주소 입력 시 지도 기준점이 자동으로 설정됩니다.'); return; }
          setStatus('busy', '주소 확인 중…');
          timer = setTimeout(run, 650);
        });
        input.addEventListener('blur', function () { clearTimeout(timer); if (input.value.trim() && !input._resolved && !input._busyPromise) run(); });
        again.addEventListener('click', function () { input._manual = false; clearTimeout(timer); run(); });
        latIn.addEventListener('input', function () { input._manual = true; setStatus('manual', '⚠️ 직접 입력한 좌표를 씁니다. 주소로 다시 맞추려면 위 [주소로 좌표 다시 찾기]를 누르세요.'); });
        lngIn.addEventListener('input', function () { input._manual = true; setStatus('manual', '⚠️ 직접 입력한 좌표를 씁니다. 주소로 다시 맞추려면 위 [주소로 좌표 다시 찾기]를 누르세요.'); });
        return;
      }
      if (f.type === 'textarea') {
        input = document.createElement('textarea');
        input.rows = f.rows || 4;
      } else if (f.type === 'select') {
        input = document.createElement('select');
        (f.options || []).forEach(function (o) {
          var opt = document.createElement('option');
          opt.value = o.value; opt.textContent = o.label;
          input.appendChild(opt);
        });
      } else {
        input = document.createElement('input');
        input.type = f.type || 'text';
      }
      input.value = f.value != null ? f.value : '';
      if (f.placeholder) input.placeholder = f.placeholder;
      if (f.type === 'number') input.inputMode = 'decimal';
      lab.appendChild(input);
      if (f.hint) {
        var hint = document.createElement('span');
        hint.className = 'field-hint';
        hint.textContent = f.hint;
        lab.appendChild(hint);
      }
      form.appendChild(lab);
      inputs[f.key] = input;
    });
    var row = document.createElement('div');
    row.className = 'btn-row';
    var submit = document.createElement('button');
    submit.type = 'submit'; submit.className = 'btn btn-primary';
    submit.textContent = submitLabel || '저장';
    var cancel = document.createElement('button');
    cancel.type = 'button'; cancel.className = 'btn';
    cancel.textContent = '취소';
    cancel.addEventListener('click', closeModal);
    row.appendChild(submit); row.appendChild(cancel);
    form.appendChild(row);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var values = {};
      Object.keys(inputs).forEach(function (k) { values[k] = inputs[k].value; });
      onSubmit(values, inputs);
    });
    modal.appendChild(form);
    backdrop.appendChild(modal);
    backdrop.addEventListener('click', function (e) { if (e.target === backdrop) closeModal(); });
    root.appendChild(backdrop);
    var first = modal.querySelector('input,textarea,select');
    if (first) first.focus();
  }
  function closeModal() { $('modalRoot').innerHTML = ''; }
  function confirmModal(message, onYes, yesLabel) {
    var root = $('modalRoot');
    root.innerHTML = '';
    var backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    var modal = document.createElement('div');
    modal.className = 'modal';
    modal.setAttribute('role', 'alertdialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = '<h2>확인</h2><p>' + esc(message) + '</p>';
    var row = document.createElement('div');
    row.className = 'btn-row';
    var yes = document.createElement('button');
    yes.className = 'btn btn-primary'; yes.textContent = yesLabel || '삭제';
    yes.addEventListener('click', function () { closeModal(); onYes(); });
    var no = document.createElement('button');
    no.className = 'btn'; no.textContent = '취소';
    no.addEventListener('click', closeModal);
    row.appendChild(yes); row.appendChild(no);
    modal.appendChild(row);
    backdrop.appendChild(modal);
    root.appendChild(backdrop);
  }

  /* ---------- 목록 공통 ---------- */
  function renderList(el, items, titleOf, subOf, onEdit, onDelete) {
    if (!el) return;
    el.innerHTML = '';
    if (!items.length) {
      var li0 = document.createElement('li');
      li0.className = 'empty muted';
      li0.textContent = '항목이 없습니다.';
      el.appendChild(li0);
      return;
    }
    items.forEach(function (item) {
      var li = document.createElement('li');
      var main = document.createElement('div');
      main.className = 'item-main';
      var t = document.createElement('div');
      t.className = 'item-title'; t.textContent = titleOf(item);
      main.appendChild(t);
      var sub = subOf(item);
      if (sub) {
        (Array.isArray(sub) ? sub : [sub]).filter(Boolean).forEach(function (line) {
          var s = document.createElement('div');
          s.className = 'item-sub'; s.textContent = line;
          main.appendChild(s);
        });
      }
      var act = document.createElement('div');
      act.className = 'item-actions';
      if (onEdit) {
        var eb = document.createElement('button');
        eb.type = 'button'; eb.className = 'mini-btn'; eb.textContent = '수정';
        eb.addEventListener('click', function () { onEdit(item); });
        act.appendChild(eb);
      }
      if (onDelete) {
        var db = document.createElement('button');
        db.type = 'button'; db.className = 'mini-btn danger'; db.textContent = '삭제';
        db.addEventListener('click', function () {
          confirmModal('정말 삭제하시겠습니까?', function () { onDelete(item); });
        });
        act.appendChild(db);
      }
      li.appendChild(main);
      li.appendChild(act);
      el.appendChild(li);
    });
  }
  function errMsg(err) { return err && err.isNetwork ? '서버에 연결할 수 없습니다' : (err && err.message) || '요청에 실패했습니다'; }
  function setCount(id, n) { var e = $(id); if (e) e.textContent = String(n); }

  /* ---------- 가이드 ---------- */
  function renderSummary() {
    setCount('sumGuides', store.guides.length);
    setCount('sumProducts', store.products.length);
    setCount('sumTemplates', store.templates.length);
    setCount('sumCompanies', store.companies.length);
    var compCount = 0;
    Object.keys(store.competitors || {}).forEach(function (k) { compCount += (store.competitors[k] || []).length; });
    setCount('sumCompetitors', compCount);
    setCount('sumUsers', store.users.length);
    setCount('cntGuides', store.guides.length);
    setCount('cntProducts', store.products.length);
    setCount('cntTemplates', store.templates.length);
    setCount('cntCompanies', store.companies.length);
    setCount('cntCompetitors', compCount);
    setCount('cntUsers', store.users.length);
    var sub = $('sumCompaniesSub');
    if (sub) {
      var teams = {};
      store.companies.forEach(function (c) { teams[c.team || '미지정'] = 1; });
      sub.textContent = Object.keys(teams).length + '개 팀';
    }
    var gsub = $('sumGuidesSub');
    if (gsub) gsub.textContent = '시나리오 ' + store.guides.length + '종';
  }

  function loadGuides() {
    apiGet('/guides').then(function (data) {
      var list = Array.isArray(data) ? data : (data.guides || []);
      renderList($('guideList'), list,
        function (g) { return g.title; },
        function (g) {
          return g.scenario_id + ' · UCRM 확인 ' + ((g.ucrm_checks || []).length) +
            '개 · 처리 ' + ((g.process || []).length) + '단계 · 유의 ' + ((g.cautions || []).length) + '개';
        },
        function (g) {
          openModal('가이드 수정 — ' + g.title, [
            { key: 'guide_text', label: '안내 문구', type: 'textarea', value: g.guide_text, rows: 4 },
            { key: 'ucrm_checks', label: 'UCRM 확인 항목 (한 줄에 하나)', type: 'textarea', value: (g.ucrm_checks || []).join('\n'), rows: 4 },
            { key: 'process', label: '처리 순서 (한 줄에 하나)', type: 'textarea', value: (g.process || []).join('\n'), rows: 4 },
            { key: 'cautions', label: '유의사항 (한 줄에 하나)', type: 'textarea', value: (g.cautions || []).join('\n'), rows: 3 }
          ], function (v) {
            if (!v.guide_text.trim()) { toast('안내 문구를 입력해 주세요.'); return; }
            request('PUT', '/guides/' + encodeURIComponent(g.scenario_id), {
              guide_text: v.guide_text,
              ucrm_checks: splitLines(v.ucrm_checks),
              process: splitLines(v.process),
              cautions: splitLines(v.cautions)
            }).then(function () { closeModal(); toast('가이드를 저장했습니다.'); loadGuides(); renderSummary(); })
              .catch(function (err) { toast(errMsg(err)); });
          });
        },
        null);
    }).catch(function (err) { toast(errMsg(err)); });
  }

  /* ---------- 상품 ---------- */
  function productFields(p) {
    p = p || {};
    return [
      { key: 'name', label: '상품명', value: p.name, placeholder: '예: 5G 스탠다드 요금제' },
      { key: 'price', label: '요금', value: p.price, placeholder: '예: 월 55,000원' },
      { key: 'benefit', label: '혜택', value: p.benefit, placeholder: '예: 데이터 12GB + 통화 무제한' },
      { key: 'conditions', label: '대상 조건', value: p.conditions, placeholder: '예: 약정 24개월' }
    ];
  }
  function submitProduct(v, done) {
    if (!v.name.trim()) { toast('상품명을 입력해 주세요.'); return; }
    request('POST', '/products', {
      name: v.name.trim(), price: v.price.trim(), benefit: v.benefit.trim(), conditions: v.conditions.trim()
    }).then(function () { closeModal(); done(); loadProducts(); renderSummary(); })
      .catch(function (err) { toast(errMsg(err)); });
  }
  function updateProduct(p, v) {
    if (!v.name.trim()) { toast('상품명을 입력해 주세요.'); return; }
    request('PUT', '/products/' + encodeURIComponent(p.id), {
      name: v.name.trim(), price: v.price.trim(), benefit: v.benefit.trim(), conditions: v.conditions.trim()
    }).then(function () { closeModal(); toast('상품을 저장했습니다.'); loadProducts(); })
      .catch(function (err) { toast(errMsg(err)); });
  }
  function loadProducts() {
    apiGet('/products').then(function (data) {
      var list = Array.isArray(data) ? data : (data.products || []);
      renderList($('productList'), list,
        function (p) { return p.name; },
        function (p) { return [p.price, p.benefit, p.conditions].filter(Boolean).join(' · '); },
        function (p) {
          openModal('상품 수정', productFields(p), function (v) { updateProduct(p, v); });
        },
        function (p) {
          request('DELETE', '/products/' + encodeURIComponent(p.id))
            .then(function () { toast('상품을 삭제했습니다.'); loadProducts(); renderSummary(); })
            .catch(function (err) { toast(errMsg(err)); });
        });
      setCount('cntProducts', list.length);
    }).catch(function (err) { toast(errMsg(err)); });
  }

  /* ---------- 템플릿 ---------- */
  function templateFields(t) {
    t = t || {};
    return [
      { key: 'name', label: '템플릿 이름', value: t.name, placeholder: '예: 기본 안내 (정중형)' },
      { key: 'tone', label: '톤', type: 'select', value: t.tone || 'formal', options: [
        { value: 'formal', label: '정중형' }, { value: 'concise', label: '간결형' }, { value: 'guide', label: '안내형' }
      ] },
      { key: 'body', label: '본문', type: 'textarea', value: t.body, rows: 5, hint: '{고객명} {혜택} {대상조건} {안내} {담당자} 자리표시자를 쓸 수 있습니다.' }
    ];
  }
  function loadTemplates() {
    apiGet('/templates').then(function (data) {
      var list = Array.isArray(data) ? data : (data.templates || []);
      renderList($('templateList'), list,
        function (t) { return t.name; },
        function (t) { return (TONE_LABEL[t.tone] || t.tone) + ' · ' + String(t.body || '').replace(/\n/g, ' ').slice(0, 46); },
        function (t) {
          openModal('템플릿 수정', templateFields(t), function (v) {
            if (!v.name.trim() || !v.body.trim()) { toast('이름과 본문을 입력해 주세요.'); return; }
            request('PUT', '/templates/' + encodeURIComponent(t.id), { name: v.name.trim(), tone: v.tone, body: v.body })
              .then(function () { closeModal(); toast('템플릿을 저장했습니다.'); loadTemplates(); })
              .catch(function (err) { toast(errMsg(err)); });
          });
        },
        function (t) {
          request('DELETE', '/templates/' + encodeURIComponent(t.id))
            .then(function () { toast('템플릿을 삭제했습니다.'); loadTemplates(); renderSummary(); })
            .catch(function (err) { toast(errMsg(err)); });
        });
      setCount('cntTemplates', list.length);
    }).catch(function (err) { toast(errMsg(err)); });
  }

  /* ---------- 사용자 ---------- */
  function userFields(u) {
    u = u || {};
    var fields = [
      { key: 'username', label: '아이디', value: u.username, placeholder: '예: sales2' },
      { key: 'name', label: '이름', value: u.name, placeholder: '예: 김영업' },
      { key: 'role', label: '역할', type: 'select', value: u.role || 'sales', options: [
        { value: 'admin', label: '관리자' }, { value: 'sales', label: '영업팀' }, { value: 'partner', label: '파트너' }
      ] },
      { key: 'team', label: '팀', value: u.team, placeholder: '예: 광주팀' }
    ];
    /* 체험용(정적) 모드는 로그인 없이 쓰는 미리보기라 비밀번호 입력칸을 두지 않는다.
       서버 모드에서만 실제 비밀번호를 받는다. */
    if (MODE !== 'static') {
      fields.splice(1, 0, { key: 'password', label: u.id ? '비밀번호 (바꿀 때만 입력)' : '비밀번호', value: '', type: 'password' });
    }
    return fields;
  }
  function loadUsers() {
    apiGet('/admin/users').then(function (data) {
      var list = Array.isArray(data) ? data : (data.users || []);
      renderList($('userList'), list,
        function (u) { return u.name + ' (' + u.username + ')'; },
        function (u) { return (ROLE_LABEL[u.role] || u.role) + ' · ' + (u.team || '팀 미지정'); },
        function (u) {
          openModal('사용자 수정', userFields(u), function (v) {
            if (!v.username.trim() || !v.name.trim()) { toast('아이디와 이름을 입력해 주세요.'); return; }
            var body = { username: v.username.trim(), name: v.name.trim(), role: v.role, team: v.team.trim() };
            if (v.password) body.password = v.password;
            request('PUT', '/admin/users/' + encodeURIComponent(u.id), body)
              .then(function () { closeModal(); toast('사용자를 저장했습니다.'); loadUsers(); })
              .catch(function (err) { toast(errMsg(err)); });
          });
        },
        function (u) {
          request('DELETE', '/admin/users/' + encodeURIComponent(u.id))
            .then(function () { toast('사용자를 삭제했습니다.'); loadUsers(); renderSummary(); })
            .catch(function (err) { toast(errMsg(err)); });
        });
      setCount('cntUsers', list.length);
    }).catch(function (err) { toast(errMsg(err)); });
  }

  /* ---------- 설정 ---------- */
  function loadSettings() {
    apiGet('/admin/settings').then(function (res) {
      var s = (res && res.settings) || res || {};
      var mainS = readMain();
      var goal = mainS && mainS.settings && mainS.settings.goal != null ? mainS.settings.goal : s.weekly_goal_pct;
      var model = (mainS && mainS.settings && mainS.settings.aiModel) || s.ai_model || '';
      var keyPlain = mainAiKeyPlain() || s.ai_api_key || '';

      if ($('setAiProvider')) $('setAiProvider').value = s.ai_provider || '';
      if ($('setAiModel')) $('setAiModel').value = model;
      if ($('setAiKey')) $('setAiKey').placeholder = keyPlain ? '설정됨 (' + maskOf(keyPlain) + ')' : '미입력 시 규칙 기반 생성';
      if ($('setKakaoKey')) $('setKakaoKey').placeholder = s.kakao_map_api_key ? '설정됨 (' + s.kakao_map_api_key + ')' : '없으면 내장 지도 사용';
      if ($('setNaverId')) $('setNaverId').value = s.naver_client_id || '';
      if ($('setNaverSecret')) {
        $('setNaverSecret').value = '';
        $('setNaverSecret').placeholder = s.naver_client_secret ? '설정됨 (' + s.naver_client_secret + ')' : '자동 수집에 사용';
      }
      if ($('setWebhook')) $('setWebhook').value = s.collect_webhook_url || '';
      if ($('setNotifyEmail')) $('setNotifyEmail').value = s.notify_email || '';
      if ($('setGoal') && goal != null && goal !== '') $('setGoal').value = goal;
      renderMainLinkState();
    }).catch(function (err) { toast(errMsg(err)); });
  }

  $('settingsForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var goalRaw = $('setGoal') ? $('setGoal').value.trim() : '';
    var goal = goalRaw === '' ? null : Math.max(0, Math.min(100, Math.round(Number(goalRaw))));
    if (goal != null && !isFinite(goal)) goal = null;
    var body = {
      ai_provider: $('setAiProvider') ? $('setAiProvider').value : '',
      ai_model: $('setAiModel') ? $('setAiModel').value.trim() : ''
    };
    if ($('setWebhook')) body.collect_webhook_url = $('setWebhook').value.trim();
    if ($('setNotifyEmail')) body.notify_email = $('setNotifyEmail').value.trim();
    if (goal != null) body.weekly_goal_pct = goal;
    if ($('setAiKey').value) body.ai_api_key = $('setAiKey').value.trim();
    if ($('setKakaoKey').value) body.kakao_map_api_key = $('setKakaoKey').value.trim();
    if ($('setNaverId')) body.naver_client_id = $('setNaverId').value.trim();
    if ($('setNaverSecret') && $('setNaverSecret').value) body.naver_client_secret = $('setNaverSecret').value.trim();

    request('PUT', '/admin/settings', body).then(function () {
      // 메인 화면과 같은 저장소에도 반영 (주간 목표·AI 설정)
      var patch = {};
      if (goal != null) patch.goal = goal;
      if (body.ai_model) patch.aiModel = body.ai_model;
      if (body.ai_api_key && body.ai_provider !== 'openai') patch.aiKey = obfuscateKey(body.ai_api_key);
      var linked = Object.keys(patch).length ? writeMainSettings(patch) : false;

      $('setAiKey').value = ''; $('setKakaoKey').value = '';
      if ($('setNaverSecret')) $('setNaverSecret').value = '';
      loadSettings();
      if (Object.keys(patch).length) {
        toast(linked
          ? '설정을 저장했습니다. 메인 화면에도 반영했습니다.'
          : '설정을 저장했습니다. 메인 화면을 한 번 열면 함께 반영됩니다.');
      } else {
        toast('설정을 저장했습니다.');
      }
    }).catch(function (err) { toast(errMsg(err)); });
  });

  /* ---------- 통계 · 로그 · 알림 ---------- */
  function loadStats() {
    apiGet('/mms/stats').then(function (data) {
      var byUser = (data && data.byUser) || [];
      var topTexts = (data && data.topTexts) || [];
      var bars = $('statsBars');
      bars.innerHTML = '';
      var max = 1;
      byUser.forEach(function (u) { max = Math.max(max, u.count || 0); });
      if (!byUser.length) {
        bars.innerHTML = '<p class="muted" style="margin:0">아직 생성 기록이 없습니다.</p>';
      }
      byUser.forEach(function (u) {
        var row = document.createElement('div');
        row.className = 'stat-row';
        var name = document.createElement('span');
        name.className = 'sr-name';
        name.textContent = (u.name || u.username || '-');
        var bar = document.createElement('span');
        bar.className = 'sr-bar';
        var fill = document.createElement('i');
        fill.style.width = Math.round(((u.count || 0) / max) * 100) + '%';
        bar.appendChild(fill);
        var val = document.createElement('span');
        val.className = 'sr-val';
        val.textContent = (u.count || 0) + '회 · AI ' + (u.ai_count || 0);
        row.appendChild(name); row.appendChild(bar); row.appendChild(val);
        bars.appendChild(row);
      });
      var top = $('statsTop');
      top.innerHTML = '';
      setCount('cntStats', byUser.length);
      if (topTexts.length) {
        var h = document.createElement('div');
        h.className = 'stat-sep';
        h.textContent = '자주 쓰는 문구';
        top.appendChild(h);
        var ul = document.createElement('ul');
        ul.className = 'admin-list';
        topTexts.slice(0, 5).forEach(function (tt) {
          var li = document.createElement('li');
          var main = document.createElement('div');
          main.className = 'item-main';
          var t = document.createElement('div');
          t.className = 'item-title';
          t.style.fontWeight = '600';
          t.textContent = tt.text || '';
          var s = document.createElement('div');
          s.className = 'item-sub';
          s.textContent = (tt.count || 0) + '회 사용';
          main.appendChild(t); main.appendChild(s);
          li.appendChild(main);
          ul.appendChild(li);
        });
        top.appendChild(ul);
      }
    }).catch(function () { /* 통계는 없어도 화면을 막지 않는다 */ });
  }
  function loadLogs() {
    apiGet('/metrics/collect-logs').then(function (data) {
      var list = Array.isArray(data) ? data : (data.logs || []);
      var el = $('logList');
      el.innerHTML = '';
      if (!list.length) { el.innerHTML = '<li class="muted" style="border:0">수집 로그가 없습니다.</li>'; return; }
      list.slice(0, 12).forEach(function (l) {
        var li = document.createElement('li');
        var time = document.createElement('time');
        time.textContent = fmtKst(l.created_at || l.createdAt || '');
        var span = document.createElement('span');
        span.textContent = l.message || l.status || '';
        li.appendChild(time); li.appendChild(span);
        el.appendChild(li);
      });
    }).catch(function () {});
  }
  function loadAlerts() {
    apiGet('/admin/alerts').then(function (data) {
      var list = Array.isArray(data) ? data : (data.alerts || []);
      var el = $('alertList');
      el.innerHTML = '';
      if (!list.length) { el.innerHTML = '<li class="muted" style="border:0">알림이 없습니다. 수집이 실패하면 여기에 쌓입니다.</li>'; return; }
      list.slice(0, 12).forEach(function (a) {
        var li = document.createElement('li');
        var time = document.createElement('time');
        time.textContent = fmtKst(a.created_at || a.createdAt || '');
        var span = document.createElement('span');
        span.textContent = a.message || a.title || '';
        li.appendChild(time); li.appendChild(span);
        el.appendChild(li);
      });
    }).catch(function () {});
  }
  $('collectBtn').addEventListener('click', function () {
    var btn = $('collectBtn');
    btn.disabled = true;
    var out = $('collectResult');
    var before = out.textContent;
    out.textContent = '수집 실행 중…';
    request('POST', '/metrics/collect', {}).then(function (res) {
      out.textContent = (res.message || '수집 완료') +
        ' · 상태 ' + (res.status || '-') +
        ' · 수집 ' + (res.collected != null ? res.collected : '-') + '건' +
        ' · 실패 ' + (res.failed != null ? res.failed : '-') + '건';
      toast('수집을 실행했습니다.');
      loadLogs(); loadAlerts();
    }).catch(function (err) {
      out.textContent = before;
      toast(errMsg(err));
    }).finally(function () { btn.disabled = false; });
  });

  /* ---------- 업체 ---------- */
  function intOrNull(x) {
    if (x === '' || x == null) return null;
    var n = Number(x);
    return isFinite(n) ? Math.round(n) : null;
  }
  function floatOrNull(x) {
    if (x === '' || x == null) return null;
    var n = Number(x);
    return isFinite(n) ? n : null;
  }
  var CARRIERS = ['KT', 'SKT', 'LG유플러스', '미확인'];
  var STAGES = ['초기접촉', '제안·견적', '계약검토', '계약완료'];
  function shortAddress(a, region) {
    var s = String(a || '').trim();
    if (!s) return '';
    // 목록 폭에 맞춰 시·도 표기만 줄인다(주소 자체는 그대로 보여 준다).
    return s.replace(/([가-힣]+)특별시/g, '$1').replace(/([가-힣]+)광역시/g, '$1');
  }
  function bizLine(c) {
    return [
      c.carrier ? '현재 ' + c.carrier : '',
      c.contract_end ? '약정 ' + c.contract_end : '',
      c.lines ? c.lines : '',
      c.stage ? c.stage : ''
    ].filter(Boolean).join(' · ');
  }
  function companyFields(c) {
    c = c || {};
    return [
      { key: 'name', label: '업체명', value: c.name, placeholder: '예: (주)수완푸드' },
      { key: 'industry', label: '업종', value: c.industry, placeholder: '예: 요식업' },
      { key: 'region', label: '지역', value: c.region || '', placeholder: '예: 광주 광산구' },
      { key: 'size', label: '규모(명)', type: 'number', value: c.size != null ? c.size : '' },
      { key: 'team', label: '담당팀', value: c.team, placeholder: '예: 광주팀' },
      { key: 'address', type: 'addr', label: '주소 (도로명 또는 지번)', value: c.address || '',
        placeholder: '예: 서울 강남구 테헤란로 152 / 부산 해운대구 센텀중앙로 48',
        hint: '주소 입력 시 지도 기준점이 자동으로 설정됩니다.', lat: c.lat, lng: c.lng },
      { key: 'carrier', label: '현재 통신사', type: 'select', value: c.carrier || '미확인', options: CARRIERS.map(function (x) { return { value: x, label: x }; }) },
      { key: 'contract_end', label: '약정 만료', value: c.contract_end || '', placeholder: '예: 2027-03 · 만료임박 · 무약정' },
      { key: 'lines', label: '회선 수', value: c.lines || '', placeholder: '예: 인터넷 1 · 폰 12' },
      { key: 'stage', label: '영업 단계', type: 'select', value: c.stage || '초기접촉', options: STAGES.map(function (x) { return { value: x, label: x }; }) },
      { key: 'status', label: '상태', type: 'select', value: c.status || '정상', options: [
        { value: '정상', label: '정상' }, { value: '주의', label: '주의' }, { value: '미노출', label: '미노출' }
      ] }
    ];
  }
  // 주소 → 좌표 확정. 이미 확인된 주소는 다시 조회하지 않는다.
  function withAddressCoords(inputs, v, opts, done) {
    var addrInput = inputs.address;
    var addr = String(v.address || '').trim();
    var lat = floatOrNull(v.lat);
    var lng = floatOrNull(v.lng);
    function finish(la, ln) { done({ lat: la, lng: ln }); }
    if (!addr) {
      if (lat == null || lng == null) toast('주소를 넣지 않으면 모드② 지도에서 이 업체가 빠집니다.');
      finish(lat, lng);
      return;
    }
    if (addrInput && addrInput._resolved && addrInput._resolvedFor === addr && !addrInput._manual) {
      finish(addrInput._resolved.lat, addrInput._resolved.lng);
      return;
    }
    // 주소를 고치지 않았고 좌표가 이미 있으면 그대로 쓴다(매번 다시 조회해 핀이 움직이지 않게).
    if (addrInput && addrInput._initial === addr && lat != null && lng != null) { finish(lat, lng); return; }
    if (lat != null && lng != null && (!addrInput || addrInput._manual)) { finish(lat, lng); return; }
    if (addrInput && addrInput._busyPromise) {
      addrInput._busyPromise.then(function (r) { finish(r.lat, r.lng); }, function () { finish(lat, lng); });
      return;
    }
    var btn = document.querySelector('.modal .btn-primary');
    if (btn) { btn.disabled = true; btn.textContent = '주소 확인 중…'; }
    LGUGeo.resolve(addr, { kakaoKey: adminSettings().kakaoKey || '', base: opts && opts.base })
      .then(function (r) { finish(r.lat, r.lng); })
      .catch(function (err) {
        if (lat != null && lng != null) { finish(lat, lng); return; }
        toast(err.message || '주소를 찾지 못했습니다.');
      })
      .finally(function () { if (btn) { btn.disabled = false; btn.textContent = opts && opts.submitLabel || '저장'; } });
  }
  function companyPayload(v, coords, keep) {
    // 지역은 주소와 함께 쓰이는 표시값이라, 빈 칸으로 저장해 기존 값을 지우지 않게 한다.
    var region = v.region ? String(v.region).trim() : '';
    if (!region && keep && keep.region) region = String(keep.region).trim();
    return {
      name: v.name.trim(), industry: v.industry.trim(), region: region,
      address: String(v.address || '').trim(),
      size: intOrNull(v.size) || 0, team: v.team.trim(), status: v.status || '정상',
      carrier: v.carrier || '미확인',
      contract_end: String(v.contract_end || '').trim(),
      lines: String(v.lines || '').trim(),
      stage: v.stage || '초기접촉',
      lat: coords.lat, lng: coords.lng
    };
  }
  function loadCompanies() {
    apiGet('/companies').then(function (data) {
      var list = Array.isArray(data) ? data : (data.companies || []);
      renderList($('companyList'), list,
        function (c) { return c.name; },
        function (c) {
          var head = [c.industry, c.region, c.team, c.status].filter(Boolean).join(' · ');
          var line2 = '주소: ' + (shortAddress(c.address, c.region) || (c.region ? c.region + ' (도로명 주소 미입력)' : '미입력'));
          return [head, line2, bizLine(c)];
        },
        function (c) {
          openModal('업체 수정 — ' + c.name, companyFields(c), function (v, inputs) {
            if (!v.name.trim()) { toast('업체명을 입력해 주세요.'); return; }
            withAddressCoords(inputs, v, { submitLabel: '저장' }, function (coords) {
              request('PUT', '/companies/' + encodeURIComponent(c.id), companyPayload(v, coords, c))
                .then(function () { closeModal(); toast('업체를 저장했습니다.'); loadCompanies(); renderCompetitorCompanySelect(); })
                .catch(function (err) { toast(errMsg(err)); });
            });
          });
        },
        function (c) {
          request('DELETE', '/companies/' + encodeURIComponent(c.id))
            .then(function () { toast('업체를 삭제했습니다.'); loadCompanies(); renderSummary(); renderCompetitorCompanySelect(); })
            .catch(function (err) { toast(errMsg(err)); });
        });
      setCount('cntCompanies', list.length);
      renderCompetitorCompanySelect();
    }).catch(function (err) { toast(errMsg(err)); });
  }
  $('addCompanyBtn').addEventListener('click', function () {
    openModal('업체 추가', companyFields(), function (v, inputs) {
      if (!v.name.trim()) { toast('업체명을 입력해 주세요.'); return; }
      withAddressCoords(inputs, v, { submitLabel: '추가' }, function (coords) {
        request('POST', '/companies', companyPayload(v, coords))
          .then(function () { closeModal(); toast('업체를 추가했습니다.'); loadCompanies(); renderSummary(); })
          .catch(function (err) { toast(errMsg(err)); });
      });
    }, '추가');
  });

  /* ---------- 경쟁매장 ---------- */
  var adminCompanies = [];
  function renderCompetitorCompanySelect() {
    var sel = $('compCompany');
    if (!sel) return;
    adminCompanies = store.companies;
    var cur = sel.value;
    sel.innerHTML = '<option value="">업체를 선택하세요</option>';
    adminCompanies.forEach(function (c) {
      var o = document.createElement('option');
      o.value = String(c.id);
      o.textContent = c.name + (c.region ? ' [' + c.region + ']' : '');
      sel.appendChild(o);
    });
    if (cur && adminCompanies.some(function (c) { return String(c.id) === cur; })) sel.value = cur;
    else if (adminCompanies.length) sel.value = String(adminCompanies[0].id);
    loadCompetitors();
  }
  function competitorFields(m, base) {
    m = m || {};
    return [
      { key: 'kind', label: '종류', type: 'select', value: m.kind === 'uplus' ? 'uplus' : 'competitor', options: [
        { value: 'uplus', label: 'LG유플러스 지점 (기본 표시)' },
        { value: 'competitor', label: '경쟁사 KT·SKT (토글 표시)' }
      ] },
      { key: 'branch_type', label: '구분 (지점일 때: 직영점 / 대리점)', value: m.branch_type || '', placeholder: '예: 직영점' },
      { key: 'name', label: '매장명', value: m.name, placeholder: '예: KT 수완점' },
      { key: 'address', type: 'addr', label: '매장 주소 (또는 기준 업체로부터의 거리/위치)', value: m.address || '',
        placeholder: '예: 부산 해운대구 센텀중앙로 48 · 업체에서 북쪽 800m',
        hint: '주소나 거리(예: 800m 북쪽)를 넣으면 좌표가 자동으로 계산됩니다.',
        lat: m.lat, lng: m.lng, base: base },
      { key: 'rating', label: '평점', value: m.rating != null ? m.rating : '', placeholder: '예: 4.3' },
      { key: 'reviews', label: '리뷰 수', type: 'number', value: m.reviews != null ? m.reviews : '' },
      { key: 'hours', label: '영업시간', value: m.hours, placeholder: '예: 10:00-20:00' },
      { key: 'recent', label: '최근 콘텐츠', value: m.recent, placeholder: '예: 결합 할인 안내 중' }
    ];
  }
  function competitorPayload(v, coords) {
    var kind = v.kind === 'uplus' ? 'uplus' : 'competitor';
    return {
      name: v.name.trim(), address: String(v.address || '').trim(),
      lat: coords.lat, lng: coords.lng,
      rating: floatOrNull(v.rating), reviews: intOrNull(v.reviews),
      hours: v.hours.trim(), recent: v.recent.trim(),
      kind: kind, branch_type: kind === 'uplus' ? v.branch_type.trim() : ''
    };
  }
  function loadCompetitors() {
    var el = $('competitorList');
    if (!el) return;
    var id = $('compCompany').value;
    if (!id) { el.innerHTML = '<li class="empty muted">업체를 선택하세요.</li>'; return; }
    apiGet('/companies/' + encodeURIComponent(id) + '/competitors').then(function (data) {
      var uplus = (data && data.uplus) || [];
      var comps = (data && data.competitors) || [];
      var list = uplus.concat(comps);
      renderList(el, list,
        function (m) { return (m.kind === 'uplus' ? '[지점] ' : '[경쟁사] ') + m.name; },
        function (m) {
          var dist = fmtDist(m.distance);
          var addr = '주소: ' + (shortAddress(m.address) || '미입력');
          if (m.kind === 'uplus') {
            return [(m.branch_type || '지점') + ' · ' + (dist || '거리 미계산') + ' · ' + (m.hours || '영업시간 미입력') + (m.recent ? ' · ' + m.recent : ''), addr];
          }
          return ['★ ' + (m.rating != null ? m.rating : '-') + ' · 리뷰 ' + (m.reviews != null ? m.reviews : '-') +
            ' · ' + (dist || '거리 미계산') + ' · ' + (m.hours || '영업시간 미입력'), addr];
        },
        function (m) {
          var baseCompany = findCompany(id);
          openModal('매장 수정 — ' + m.name, competitorFields(m, function () {
            var b = findCompany($ ('compCompany').value) || baseCompany;
            return b && b.lat != null && b.lng != null ? { lat: b.lat, lng: b.lng } : null;
          }), function (v, inputs) {
            if (!v.name.trim()) { toast('매장명을 입력해 주세요.'); return; }
            withAddressCoords(inputs, v, { submitLabel: '저장' }, function (coords) {
              request('PUT', '/companies/' + encodeURIComponent(id) + '/competitors/' + encodeURIComponent(m.id), competitorPayload(v, coords))
                .then(function () { closeModal(); toast('매장을 저장했습니다.'); loadCompetitors(); })
                .catch(function (err) { toast(errMsg(err)); });
            });
          });
        },
        function (m) {
          request('DELETE', '/companies/' + encodeURIComponent(id) + '/competitors/' + encodeURIComponent(m.id))
            .then(function () { toast('매장을 삭제했습니다.'); loadCompetitors(); renderSummary(); })
            .catch(function (err) { toast(errMsg(err)); });
        });
    }).catch(function (err) { toast(errMsg(err)); });
  }
  $('compCompany').addEventListener('change', loadCompetitors);
  $('addCompetitorBtn').addEventListener('click', function () {
    var id = $('compCompany').value;
    if (!id) { toast('먼저 업체를 선택해 주세요.'); return; }
    openModal('매장 추가', competitorFields(null, function () {
      var b = findCompany($('compCompany').value);
      return b && b.lat != null && b.lng != null ? { lat: b.lat, lng: b.lng } : null;
    }), function (v, inputs) {
      if (!v.name.trim()) { toast('매장명을 입력해 주세요.'); return; }
      withAddressCoords(inputs, v, { submitLabel: '추가' }, function (coords) {
        request('POST', '/companies/' + encodeURIComponent(id) + '/competitors', competitorPayload(v, coords))
          .then(function () { closeModal(); toast('매장을 추가했습니다.'); loadCompetitors(); renderSummary(); })
          .catch(function (err) { toast(errMsg(err)); });
      });
    }, '추가');
  });

  /* ---------- 추가 버튼 ---------- */
  $('addProductBtn').addEventListener('click', function () {
    openModal('상품 추가', productFields(), function (v) { submitProduct(v, function () { toast('상품을 추가했습니다.'); }); }, '추가');
  });
  $('addTemplateBtn').addEventListener('click', function () {
    openModal('템플릿 추가', templateFields(), function (v) {
      if (!v.name.trim() || !v.body.trim()) { toast('이름과 본문을 입력해 주세요.'); return; }
      request('POST', '/templates', { name: v.name.trim(), tone: v.tone, body: v.body })
        .then(function () { closeModal(); toast('템플릿을 추가했습니다.'); loadTemplates(); renderSummary(); })
        .catch(function (err) { toast(errMsg(err)); });
    }, '추가');
  });
  $('addUserBtn').addEventListener('click', function () {
    openModal('사용자 추가', userFields(), function (v) {
      if (!v.username.trim() || (MODE !== 'static' && !v.password) || !v.name.trim()) {
        toast(MODE === 'static' ? '아이디·이름을 입력해 주세요.' : '아이디·비밀번호·이름을 입력해 주세요.'); return;
      }
      var newUser = { username: v.username.trim(), name: v.name.trim(), role: v.role, team: v.team.trim() };
      if (MODE !== 'static') newUser.password = v.password;
      request('POST', '/admin/users', newUser)
        .then(function () { closeModal(); toast('사용자를 추가했습니다.'); loadUsers(); renderSummary(); })
        .catch(function (err) { toast(errMsg(err)); });
    }, '추가');
  });

  /* ---------- 초기화 ---------- */
  $('resetBtn').addEventListener('click', function () {
    confirmModal('샘플 데이터로 되돌립니다. 여기서 수정한 가이드·상품·업체·사용자·설정이 모두 사라집니다.', function () {
      store = clone(SEED);
      saveStore();
      loadAll();
      toast('샘플 데이터로 초기화했습니다.');
    }, '초기화');
  });

  /* ---------- 요약 타일 이동 ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.sum-tile'), function (btn) {
    btn.addEventListener('click', function () {
      var el = $(btn.getAttribute('data-jump'));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ---------- 시작 ---------- */
  function loadAll() {
    loadGuides(); loadProducts(); loadTemplates(); loadUsers();
    loadSettings(); loadStats(); loadLogs(); loadAlerts();
    loadCompanies();
    renderSummary();
    renderMainLinkState();
  }

  var chip = $('userChip');
  var u = currentUser();
  if (chip && u) {
    var roleLabel = ROLE_LABEL[u.role] || '관리자';
    chip.textContent = u.name || u.username || '관리자';
    var sub = document.createElement('span');
    sub.className = 'chip-sub';
    sub.textContent = ' · ' + (u.name === roleLabel ? (u.team || roleLabel) : roleLabel);
    chip.appendChild(sub);
  }
  var modeChip = $('modeChip');
  if (modeChip) modeChip.textContent = MODE === 'static' ? '체험용 샘플 데이터 · 가이드 ' + store.guides.length + ' · 업체 ' + store.companies.length : '서버 연결';
  loadAll();
})();
