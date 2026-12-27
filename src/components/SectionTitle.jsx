import { useReveal } from '../hooks/motion.js'

// 번호 + 큰 제목 + 점선 + 지면 번호
export default function SectionTitle({ no, page, children }) {
  const ref = useReveal()
  return (
    <div className="section-title" ref={ref}>
      <span className="label" aria-hidden="true">{no}</span>
      <h2>{children}</h2>
      <span className="leader" aria-hidden="true" />
      <span className="label" aria-hidden="true">P. {page}</span>
    </div>
  )
}

// 지면 아래 괘선과 면 이름
export const Folio = ({ page, name }) => (
  <p className="folio" aria-hidden="true">
    <span>{page ? `P. ${page}` : ''}</span>
    <span>{name}</span>
  </p>
)
