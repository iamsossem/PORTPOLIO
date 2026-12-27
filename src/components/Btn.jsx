// 이중 괘선 버튼: 글자 칸 + 화살표 칸. href가 있으면 링크, 없으면 버튼입니다.
export function BtnFace({ children, icon = '→' }) {
  const face = (
    <>
      <span className="btn-text">{children}</span>
      <span className="btn-icon" aria-hidden="true">
        <i>{icon}</i>
        <i>{icon}</i>
      </span>
    </>
  )
  return (
    <>
      {face}
      {/* 색이 반전된 같은 버튼. 마우스를 올리면 왼쪽부터 드러납니다. */}
      <span className="btn-fill" aria-hidden="true">
        {face}
      </span>
    </>
  )
}

export function Btn({ href, children, icon, primary, ...rest }) {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag className={primary ? 'btn primary' : 'btn'} href={href} type={href ? undefined : 'button'} {...rest}>
      <BtnFace icon={icon}>{children}</BtnFace>
    </Tag>
  )
}
