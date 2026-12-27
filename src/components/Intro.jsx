import { useEffect, useState } from 'react'
import { reducedMotion } from '../hooks/motion.js'
import { site } from '../data/site.js'

const KEY = 'stella-printed'
const seen = () => {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

// 첫 방문 때 한 번: 인쇄기가 돌아가는 화면이 걷히고 1면이 나옵니다. 누르면 바로 넘어갑니다.
export default function Intro() {
  const [show, setShow] = useState(() => !seen() && !reducedMotion() && !window.location.hash)
  useEffect(() => {
    if (!show) return undefined
    const done = () => {
      try {
        sessionStorage.setItem(KEY, '1')
      } catch {
        /* 저장을 못 해도 화면은 넘어갑니다 */
      }
      setShow(false)
    }
    const timer = setTimeout(done, 2100)
    window.addEventListener('keydown', done)
    window.addEventListener('pointerdown', done)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', done)
      window.removeEventListener('pointerdown', done)
    }
  }, [show])
  if (!show) return null
  return (
    <div className="intro" aria-hidden="true">
      <p className="intro-note">인쇄 들어가는 중…</p>
      <p className="intro-title">{site.name}</p>
      <span className="intro-bar" />
    </div>
  )
}
