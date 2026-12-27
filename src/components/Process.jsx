import { useEffect, useRef, useState } from 'react'
import SectionTitle, { Folio } from './SectionTitle.jsx'
import { reducedMotion } from '../hooks/motion.js'
import { editions } from '../data/press.js'

// 두 판을 한 줄로 이어 붙입니다. 수원시 도서관 5면 다음에 골라담냥 5면이 이어집니다.
const ids = Object.keys(editions)
const sheets = ids.flatMap((id) => editions[id].steps.map((step) => ({ ...step, id })))
const PER = editions[ids[0]].steps.length

// 마우스를 따라 사진을 확대합니다(돋보기).
// 클릭해서 넘어온 직후에는 커서가 사진 위에 있어도 확대하지 않고, 마우스를 움직일 때 확대합니다.
const aim = (e) => {
  e.currentTarget.classList.add('zoom')
  const box = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${((e.clientX - box.left) / box.width) * 100}%`)
  e.currentTarget.style.setProperty('--y', `${((e.clientY - box.top) / box.height) * 100}%`)
}

// P02 · S03 작업 과정: 지면이 화면에 고정되고, 스크롤하면 다음 장면이 인쇄됩니다.
export default function Process() {
  const track = useRef(null)
  const stage = useRef(null)
  const [at, setAt] = useState(0) // 전체 10면 가운데 지금 면
  // 카드·ARCHIVE에서 넘어온 요청
  const [jump, setJump] = useState(null)
  const id = sheets[at].id
  const { steps } = editions[id]
  const first = ids.indexOf(id) * PER
  const active = at - first

  useEffect(() => {
    let frame = 0
    const run = () => {
      frame = 0
      const box = track.current.getBoundingClientRect()
      const total = box.height - stage.current.offsetHeight
      const pos = total > 0 ? Math.min(1, Math.max(0, (64 - box.top) / total)) * sheets.length : 0
      const now = Math.min(sheets.length - 1, Math.floor(pos))
      setAt(now)
      stage.current.style.setProperty('--p', String(Math.min(1, pos - now)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(run)
    }
    run()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const go = (i) => {
    const box = track.current.getBoundingClientRect()
    const total = box.height - stage.current.offsetHeight
    const behavior = reducedMotion() ? 'auto' : 'smooth'
    // 좁은 화면은 다섯 면이 차례로 놓여 있어 해당 면으로 바로 갑니다.
    if (total <= 0) {
      stage.current.querySelectorAll('.sheet')[i].scrollIntoView({ behavior })
      return
    }
    window.scrollTo({ top: window.scrollY + box.top - 64 + (total * (i + 0.15)) / sheets.length, behavior })
  }

  useEffect(() => {
    const open = ({ detail }) => setJump({ to: ids.indexOf(detail.id) * PER + detail.step })
    window.addEventListener('press:open', open)
    return () => window.removeEventListener('press:open', open)
  }, [])
  useEffect(() => {
    if (!jump) return
    stage.current.focus({ preventScroll: true })
    go(jump.to)
  }, [jump])

  return (
    <section id="process">
      <SectionTitle no="03" page="3">Process</SectionTitle>
      <div className="press" ref={track}>
        <div className="press-stage" ref={stage} tabIndex={-1}>
          <div className="press-head">
            <p className="label">
              PROCESS EDITION <span className="press-count">· {active + 1} / {steps.length}면</span>
            </p>
            <div className="press-editions" role="group" aria-label="프로젝트 선택">
              {Object.entries(editions).map(([key, { name }]) => (
                <button key={key} type="button" aria-pressed={key === id} onClick={() => go(ids.indexOf(key) * PER)}>
                  {name}
                </button>
              ))}
            </div>
          </div>
          <ol className="press-tabs">
            {steps.map(({ title }, i) => (
              <li key={title} className={i < active ? 'done' : undefined}>
                <button type="button" aria-current={i === active ? 'step' : undefined} onClick={() => go(first + i)}>
                  <span>0{i + 1}</span>
                  {title}
                </button>
              </li>
            ))}
          </ol>
          <div className="press-sheets">
            {sheets.map((step, i) => (
              <article key={step.id + step.title} className={i === at ? 'sheet on' : 'sheet'}>
                <div className="sheet-story">
                  <p className="sheet-ed label">{editions[step.id].name}</p>
                  <p className="sheet-no" aria-hidden="true">
                    0{(i % PER) + 1}
                  </p>
                  <h3>{step.title}</h3>
                  <p className="sheet-deck">{step.deck}</p>
                  <p className="sheet-body">{step.body}</p>
                  <ul>
                    {step.facts.map((fact) => (
                      <li key={fact}>{fact}</li>
                    ))}
                  </ul>
                </div>
                <figure>
                  <div className="sheet-photo" onMouseMove={aim} onMouseLeave={(e) => e.currentTarget.classList.remove('zoom')}>
                    <img src={step.src} alt={step.caption} />
                  </div>
                  <figcaption className="label">
                    <span>▲ {step.caption}</span>
                    <span className="hint" aria-hidden="true">마우스를 올리면 확대</span>
                  </figcaption>
                </figure>
              </article>
            ))}
          </div>
        </div>
      </div>
      <Folio name="Process" />
    </section>
  )
}

