import { BtnFace } from './Btn.jsx'
import { openPress } from '../press.js'

// 요약의 종류에 맞는 PROCESS 면: 문제 → 01, 해결 → 04, 검증 → 05
const sheet = { 문제: 0, 해결: 3, 검증: 4 }

// 두 프로젝트의 장면을 짧은 기사로 모았습니다. 내용은 케이스 스터디에서 옮긴 것입니다.
const notes = [
  ['suwon-library', '수원시 도서관', '문제', "'비치중'만으로는 알기 어려워요", '말과 아이콘만으로는 지금 빌릴 수 있는지 판단하기 어려웠습니다.'],
  ['golla-damnyang', '골라담냥', '문제', '두 마리 입맛이 달라요', '매달 간식을 고르는 일이 부담이 되는 지점에서 출발했습니다.'],
  ['suwon-library', '수원시 도서관', '해결', '상태를 쉬운 말로', '대출 상태를 쉬운 말로 적고 반납예정일과 예약 버튼을 함께 보여줍니다.'],
  ['golla-damnyang', '골라담냥', '해결', '8칸 도시락에 담기', '도시락에 담고, 로그인 없이 3칸만 적어 신청합니다.'],
  ['suwon-library', '수원시 도서관', '검증', '4명 모두 예약 완료', '와이어프레임 테스트에서 동료 4명이 모두 예약까지 마쳤습니다.'],
  ['golla-damnyang', '골라담냥', '검증', '테스트 케이스 29개', '상·중 테스트 케이스로 핵심 흐름이 끝까지 이어지는 것을 확인했습니다.'],
]

export default function Archive({ picked }) {
  const shown = picked ? notes.filter(([id]) => id === picked) : notes
  const name = picked && shown[0][1]
  return (
    <div className="archive">
      <h3 className="label">ARCHIVE · {name ? `${name}의 장면들` : '지난 장면들'}</h3>
      <ul aria-label="지난 장면들">
        {shown.map(([id, project, kind, title, text]) => (
          <li key={title}>
            <p className="meta">
              <span className="label">{project}</span>
              <span className="tag">{kind}</span>
            </p>
            <h4>{title}</h4>
            <p>{text}</p>
            <a className="btn" href="#process" onClick={openPress(id, sheet[kind])} aria-label={`${project} 과정 보기: ${title}`}>
              <BtnFace icon="↗">과정 보기</BtnFace>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

