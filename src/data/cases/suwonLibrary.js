// 출처: 피그마 '디자인예시01-CASE01' 페이지 (문구는 원문 그대로)
// 블록 종류: h(소제목) · p(문단) · list · table · image
import cover from '../../assets/suwon/cover.webp'
import audit from '../../assets/suwon/audit.webp'
import testBefore from '../../assets/suwon/test-before.webp'
import testAfter from '../../assets/suwon/test-after.webp'
import search from '../../assets/suwon/search.webp'
import step1 from '../../assets/suwon/step1.webp'
import step2 from '../../assets/suwon/step2.webp'
import step3 from '../../assets/suwon/step3.webp'

const h = (text) => ({ kind: 'h', text })
const p = (text) => ({ kind: 'p', text })
const list = (...items) => ({ kind: 'list', items })
const table = (head, ...rows) => ({ kind: 'table', head, rows })
const image = (label, src, alt, shape) => ({ kind: 'image', label, src, alt, shape })

export default {
  cover: { src: cover, alt: '수원시 도서관 데스크톱 메인 화면' },
  id: 'suwon-library',
  title: '수원시 도서관',
  type: 'UI/UX 개선 · 반응형 웹',
  period: '2026.12',
  role: '1인 · 기획 · 디자인 시스템 · 바이브코딩',
  tools: 'Figma · Claude · Vibe Coding · After Effects · Premiere Pro',
  summary: '헛걸음하지 않도록, 대출 상태를 한눈에',
  result: '와이어프레임 테스트에서 동료 4명 모두 예약까지 마쳤습니다.',
  highlight: { swap: ['비치중', '대출가능'], caption: '도서관 말을 이용자의 말로 바꿨습니다', note: '와이어프레임 테스트 · 동료 4명 예약 4/4 완료' },
  brief: {
    problem: "'비치중' 같은 말과 아이콘만으로는 빌릴 수 있는지 알기 어렵습니다.",
    solution: '상태를 쉬운 말로 적고, 반납예정일과 예약 버튼을 함께 보여줍니다.',
    outcome: '와이어프레임 테스트에서 동료 4명 모두 예약까지 마쳤습니다.',
  },
  screens: [
    h('빌릴 수 있는지, 첫눈에 보이게 했습니다'),
    image('검색 결과 화면', search, '검색 결과 화면: 책마다 대출 가능 여부와 예약 버튼 표시', 'phone'),
    list(
      '① 상태 라벨: 표지 위에 글자로 표시',
      '② 상태 한 줄: 대출 중이면 반납예정일까지',
      '③ 행동 버튼: 상태를 본 자리에서 바로 예약',
    ),
    h('본 자리에서, 세 단계면 예약이 끝납니다'),
    image('STEP 01 수령 도서관 선택', step1, '예약 1단계: 가까운 도서관 선택', 'phone'),
    p('거리, 운영 상태, 잔여 권수를 비교합니다.'),
    image('STEP 02 예약 정보 확인', step2, '예약 2단계: 장소, 수령 기한, 주의사항 확인', 'phone'),
    p('수령 장소와 기한, 주의사항을 확인합니다.'),
    image('STEP 03 예약 완료', step3, '예약 3단계: 예약 완료와 알림 설정', 'phone'),
    p('수령 장소와 시간을 알려줍니다.'),
  ],
  problem: [
    h("'비치중', 지금 빌릴 수 있다는 뜻일까요?"),
    {
      ...image('현재 화면 점검 캡처', audit, '번호 1·2·3으로 막힌 지점을 표시한 기존 도서 검색 화면'),
      // 캡처에서 왼쪽 휴대폰 부분만 쓰고, 번호 위치(x, y: %)와 문제 문구는 화면 위에 따로 그립니다.
      marks: [
        { x: 41.3, y: 36.9, text: '대출 상태를 알기 어려움' },
        { x: 41.3, y: 52.4, text: '반납예정일이 보이지 않음' },
        { x: 82.6, y: 67.7, text: '예약으로 이어지지 않음' },
      ],
    },
    h('68세 이용자의 눈으로 다시 걸어 봤습니다'),
    p('박영수 · 68세 · 노안 — “가기 전에, 빌릴 수 있는지 확실히 알고 싶어요.”'),
    p('공개 자료와 점검 결과를 바탕으로 만든 가상 인물입니다.'),
    table(
      ['단계', '생각', '행동', '기회'],
      ['도서 검색', '“읽고 싶은 책이 있네”', '책 제목을 검색', '검색창을 첫 화면에 배치'],
      ['결과 확인', '“빌릴 수 있다는 건가?”', '원형 아이콘을 봄', '글자 라벨 + 테두리'],
      ['용어 파악', '“비치중이 무슨 뜻이지?”', "'비치중'을 읽음", '쉬운 말로 바꾸기'],
      ['방문 결정', '“가면 빌릴 수 있겠지”', '가능하다고 판단', '반납예정일 표시'],
      ['도서관 방문', '“책이 없잖아…”', '서가에서 책을 찾음', '방문 전 예약 연결'],
    ),
  ],
  solution: [
    h('상태가 읽히면 헛걸음이 줄 거라 보았습니다'),
    p('IF 대출 상태를 쉬운 말과 반납예정일로 보여주고, 바로 예약하게 이어주면 THEN 이용자는 방문 전에 빌릴 수 있는지 판단하고 다음 행동까지 마칠 것이다.'),
    h('고민한 지점과 제가 고른 답'),
    list(
      "대출 상태: '대출불가'만 → 반납예정일까지 한 줄로. 언제 갈 수 있는지 남지 않게 했습니다.",
      '예약 버튼: 도서 상세 화면 → 검색 결과 카드로. 대신 한 화면에 보이는 책이 줄었습니다.',
    ),
    h('“어디서 봐요?” 한마디에 화면을 고쳤습니다'),
    p('멈칫한 지점: “빌릴 수 있는지는 어디서 봐요?”'),
    image('테스트 후 개선 전', testBefore, '개선 전 와이어프레임: 대출 상태가 표지 아래에만 있음', 'narrow'),
    image('테스트 후 개선 후', testAfter, '개선 후 와이어프레임: 표지 위에 대출 상태를 한 번 더 표시', 'narrow'),
  ],
  wrapup: [
    h('4명 모두 예약 성공, 다음은 실제 이용자입니다'),
    p('동료 4명 · 와이어프레임 기준'),
    table(
      ['과업', '확인한 것', '성공'],
      ['상태 확인', '빌릴 수 있는 책인지 확인', '4/4'],
      ['반납예정일 확인', '대출 중인 책의 날짜 확인', '4/4'],
      ['도서 예약', '예약 완료까지 진행', '4/4'],
    ),
    h('AI와 만들고, 판단은 제가 했습니다'),
    list(
      'AI에게 맡긴 것: 기준 문서를 주고 React 화면과 컴포넌트 초안 만들기',
      '제가 고친 것: 상태 글자의 밝은 주황(#FF8700, 대비 2.41:1)을 진한 주황(#B56000, 4.53:1)으로 바꿨습니다.',
    ),
    h('회고: Keep · Problem · Try'),
    list(
      'Keep: 테스트에서 멈칫한 지점을 그냥 넘기지 않고 화면을 고쳤습니다.',
      'Problem: 개선 전 화면은 테스트하지 않아, 얼마나 나아졌는지 비교하지 못했습니다.',
      'Try: 개선 전 화면을 먼저 테스트해 비교 기준을 만들고, 실제 이용자에게 확인하겠습니다.',
    ),
  ],
  links: { site: 'https://iamsossem.github.io/figma-practice/', figma: '', github: 'https://github.com/iamsossem/figma-practice' },
}









