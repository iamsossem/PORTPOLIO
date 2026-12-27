import { Btn } from './Btn.jsx'

// 주소가 없는 링크는 그리지 않습니다.
export default function ExternalAction({ href, children, download = false, primary = false }) {
  if (!href) return null
  return download ? (
    <Btn href={href} download primary={primary} icon="↓">{children}</Btn>
  ) : (
    <Btn href={href} target="_blank" rel="noreferrer" primary={primary} icon="↗">{children}</Btn>
  )
}
