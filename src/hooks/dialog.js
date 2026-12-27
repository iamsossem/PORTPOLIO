import { useEffect, useRef } from 'react'

// 상세·메뉴 공통: 열리면 초점을 안으로 옮기고 ESC로 닫습니다. 뒤 화면은 App에서 inert 처리합니다.
export function useDialog(onClose) {
  const ref = useRef(null)
  useEffect(() => {
    ref.current.focus({ preventScroll: true })
  }, [])
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])
  return ref
}
