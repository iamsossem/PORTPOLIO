import { Btn } from './Btn.jsx'
import { site } from '../data/site.js'

// 화면 오른쪽 아래에 고정된 바로가기. onContact는 상세 창을 닫고 연락 영역으로 갈 때 씁니다.
export default function Dock({ onContact }) {
  const contact = onContact && ((event) => {
    event.preventDefault()
    onContact()
  })
  return (
    <aside className="dock" aria-label="바로가기">
      <Btn href={site.portfolioPdf} target="_blank" rel="noreferrer" icon="↗">전체 PDF 보기</Btn>
      <Btn href="#contact" icon="✉" primary onClick={contact}>연락하기</Btn>
    </aside>
  )
}


