import { useEffect, useState } from 'react'
import { Folio } from './SectionTitle.jsx'
import { Btn } from './Btn.jsx'
import { site } from '../data/site.js'
import { reducedMotion } from '../hooks/motion.js'

const today = () => new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }).format(new Date())

// 속보: 작업물이 아닌 소개·역량·도구·연락 이야기입니다. (구분, 제목, 이동할 곳)
const flashes = [
  ['소개', 'AI는 도구로 쓰고, 판단은 직접 합니다', '#about'],
  ['역량', '문제 정의부터 반응형 구현, 사용성 테스트까지', '#about'],
  ['도구', 'Figma · Claude · Antigravity · React · After Effects', '#about'],
  ['지원', '신입 UI/UX 디자이너·웹퍼블리셔, 면접에서 뵙고 싶습니다', '#contact'],
]

// 인트로가 나오는 첫 방문이면, 걷힌 뒤에 제목이 찍히도록 기다립니다.
const introWait = () => {
  try {
    return !reducedMotion() && !window.location.hash && sessionStorage.getItem('stella-printed') !== '1' ? 1.9 : 0
  } catch {
    return 0
  }
}

export default function Front() {
  const [wait] = useState(introWait)
  const [flash, setFlash] = useState(0)
  const [stopped, setStopped] = useState(false) // 정지 버튼
  const [held, setHeld] = useState(false) // 읽는 동안(마우스·초점) 잠시 멈춤

  useEffect(() => {
    if (stopped || held) return undefined
    const timer = setInterval(() => setFlash((n) => (n + 1) % flashes.length), 3500)
    return () => clearInterval(timer)
  }, [stopped, held])

  const hold = {
    onMouseEnter: () => setHeld(true),
    onMouseLeave: () => setHeld(false),
    onFocus: () => setHeld(true),
    onBlur: () => setHeld(false),
  }
  const [topic, text, href] = flashes[flash]
  let n = 0 // 글자가 찍히는 순서

  return (
    <section id="top" className="front" style={{ '--wait': `${wait}s` }}>
      <h1 className="masthead" aria-label={site.name}>
        {["STELLA's", 'PORTFOLIO'].map((word, w) => (
          <span key={word} aria-hidden="true">
            {w > 0 && (
              <>
                {' '}
                <br />
              </>
            )}
            {[...word].map((letter, i) => (
              <span key={i} className="type" style={{ '--i': n++ }}>
                <span>{letter}</span>
              </span>
            ))}
          </span>
        ))}
      </h1>
      <p className="dateline label">오늘 · {today()}</p>

      <div className="flash" {...hold}>
        <span className="tag">속보</span>
        <a key={flash} href={href}>
          <b>{topic}</b> {text} <span aria-hidden="true">→</span>
        </a>
        <button type="button" onClick={() => setStopped((v) => !v)} aria-pressed={stopped}>
          {stopped ? '▶ 재생' : '❚❚ 정지'}
        </button>
      </div>

      <div className="lead">
        <p className="headline">
          <span className="line">디자인에서 구현까지,</span>
          <em className="line">
            <mark>판단의 근거</mark>를 설명합니다.
          </em>
        </p>
        <p className="role">{site.person} · UI/UX 디자이너 · 웹퍼블리셔</p>
        <Btn href="#work" icon="↓">더 보기</Btn>
      </div>

      <div className="barcode" aria-hidden="true">
        <span />
        <p>9 771227 000013</p>
      </div>
      <Folio page="1" name="Manifesto" />
    </section>
  )
}


