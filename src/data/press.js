// PROCESS 지면의 두 판. 내용은 각 케이스 스터디에서 옮긴 것입니다.
import audit from '../assets/suwon/audit.webp'
import ia from '../assets/suwon/ia.webp'
import system from '../assets/suwon/design-system.webp'
import main from '../assets/suwon/search.webp'
import test from '../assets/suwon/test-after.webp'
import hero from '../assets/golla/hero.webp'
import box1 from '../assets/golla/box1.webp'
import box2 from '../assets/golla/box2.webp'
import cats from '../assets/golla/cats.webp'
import salmon from '../assets/golla/salmon.webp'

const suwon = [
  {
    title: '문제 정의',
    deck: '누가 어디에서 불편한지부터 확인합니다.',
    body: "도서관 홈페이지를 직접 써 보니 '비치중'이라는 말만으로는 빌릴 수 있는지 바로 알기 어려웠습니다. 휴리스틱, KWCAG, 정부 가이드라인을 기준으로 막히는 지점을 화면에 표시했습니다.",
    facts: ['대출 상태를 알기 어려움', '반납예정일이 보이지 않음', '확인 뒤 예약으로 이어지지 않음'],
    src: audit,
    caption: '기존 도서 검색 화면 점검',
  },
  {
    title: '요구사항',
    deck: '해야 할 일과 하지 않을 일을 정리합니다.',
    body: '빌릴 수 있는지 판단할 수 없게 만드는 문제를 가장 먼저(P0) 골랐습니다. 실제 데이터가 필요한 일은 이번 범위에서 뺐습니다.',
    facts: ['포함: 상태 라벨, 반납예정일, 바로 예약', '보류: 상태와 소장 정보 불일치', '흐름: 검색 결과에서 3단계 예약'],
    src: ia,
    caption: '수원시 도서관 정보 구조(IA)',
  },
  {
    title: '디자인 시스템',
    deck: '색, 글자, 간격의 기준을 먼저 세웁니다.',
    body: 'KWCAG 2.2와 디지털 정부서비스 UI/UX 가이드라인을 바탕으로 기준을 하나로 정리했습니다.',
    facts: ['서체는 Pretendard', '모든 글자 16px 이상', '터치 영역 44 × 44px'],
    src: system,
    caption: '글자 크기와 굵기 기준표',
  },
  {
    title: '구현',
    deck: '디자인한 화면을 직접 코드로 옮깁니다.',
    body: 'React와 Vite로 검색부터 예약 완료까지 이어지는 화면을 만들었습니다. AI가 만든 초안은 직접 확인하고 고쳤습니다.',
    facts: ['6개 화면 이동 구현', '상태 글자색 대비 2.41:1 → 4.53:1', '반응형 웹, GitHub Pages 배포'],
    src: main,
    caption: '검색 결과 화면',
  },
  {
    title: '검증',
    deck: '써 보게 하고, 막히는 곳을 고칩니다.',
    body: "동료 4명이 와이어프레임으로 예약까지 마쳤습니다. 1명이 상태를 찾다 멈칫해서 표지 위에 상태를 한 번 더 붙였습니다.",
    facts: ['상태 확인 4/4', '반납예정일 확인 4/4', '도서 예약 4/4 (동료 테스트)'],
    src: test,
    caption: '테스트 뒤에 고친 화면',
  },
]

const golla = [
  {
    title: '문제 정의',
    deck: '누가 어디에서 불편한지부터 확인합니다.',
    body: '두 마리 입맛이 달라 매달 간식을 고르기가 어려웠습니다. 기존 쇼핑몰은 상품이 빽빽하고 구매 단계가 길어, 매달 반복하기에는 부담이라고 보았습니다.',
    facts: ['상품이 빽빽해서 고르기 어려움', '구매 단계가 많고 복잡함', '다묘라 한 가지로 맞추기 어려움 (가정)'],
    src: cats,
    caption: '간식 상자 앞의 고양이 두 마리',
  },
  {
    title: '요구사항',
    deck: '해야 할 일과 하지 않을 일을 정리합니다.',
    body: "핵심 행동을 '박스를 구성하고 정기배송 신청까지 완료하기'로 정했습니다. 고양이 수 선택을 없애고 도시락 1개를 8칸으로 단순하게 만들었습니다.",
    facts: ['홈 → 박스 만들기 → 장바구니 → 신청 → 완료', '로그인 없이 3칸만 입력', '요구사항 R-01~20 문서화'],
    src: box2,
    caption: '도시락 구성 예',
  },
  {
    title: '디자인 시스템',
    deck: '색, 글자, 간격의 기준을 먼저 세웁니다.',
    body: '초록은 바탕으로, 보라는 행동 하나에만 썼습니다. 오아시스마켓, Scrumbles, Bark의 화면을 살펴보고 기준을 정했습니다.',
    facts: ['서체는 Pretendard', '초록 #2F7D4F · 잉크 #17402A', '행동 버튼은 보라 #5B3FD0'],
    src: salmon,
    caption: '골라담냥 연어 간식 팩',
  },
  {
    title: '구현',
    deck: '디자인한 화면을 직접 코드로 옮깁니다.',
    body: '단계마다 결과를 승인한 뒤 다음으로 넘어가며 React로 만들었습니다. +를 누르면 간식 사진이 곡선으로 날아가 빈 칸에 들어갑니다.',
    facts: ['인터랙션 41개 구현', '30,000원 이상 무료배송 진행바', 'React · Vite · GitHub Pages'],
    src: box1,
    caption: '간식을 담는 고양이 귀 도시락',
  },
  {
    title: '검증',
    deck: '써 보게 하고, 막히는 곳을 고칩니다.',
    body: '우선순위 상·중 테스트 케이스 29개를 동료 1명이 실제 기기에서 안내 없이 해 봤고, 핵심 흐름이 끝까지 이어지는 것을 확인했습니다.',
    facts: ['PC와 휴대폰에서 신청 완료 확인', '상·중 테스트 케이스 29개', '남은 것: 고양이 보호자 테스트'],
    src: hero,
    caption: '고양이와 간식 도시락',
  },
]

export const editions = {
  'suwon-library': { name: '수원시 도서관', steps: suwon },
  'golla-damnyang': { name: '골라담냥', steps: golla },
}

