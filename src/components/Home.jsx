import { useState } from 'react'
import SectionTitle, { Folio } from './SectionTitle.jsx'
import Placeholder from './Placeholder.jsx'
import Archive from './Archive.jsx'
import { BtnFace } from './Btn.jsx'
import Front from './Front.jsx'
import { projects } from '../data/projects.js'
import { showImages } from '../data/site.js'
import { useReveal } from '../hooks/motion.js'
import { openPress } from '../press.js'

// 대표 이미지를 마우스 방향으로 살짝 기울입니다.
// 카드 전체를 덮는 링크가 있어, 이벤트는 카드에서 받고 이미지 영역 안인지 확인합니다.
const level = (e) => {
  const frame = e.currentTarget.querySelector('.frame')
  frame.style.setProperty('--rx', '0deg')
  frame.style.setProperty('--ry', '0deg')
  frame.classList.remove('tilt')
}
const tilt = (e) => {
  const frame = e.currentTarget.querySelector('.frame')
  const box = frame.getBoundingClientRect()
  const x = (e.clientX - box.left) / box.width
  const y = (e.clientY - box.top) / box.height
  if (x < 0 || x > 1 || y < 0 || y > 1) return level(e)
  frame.classList.add('tilt')
  frame.style.setProperty('--ry', `${(x - 0.5) * 10}deg`)
  frame.style.setProperty('--rx', `${(0.5 - y) * 8}deg`)
}

function Card({ project, onPick }) {
  const ref = useReveal()
  return (
    // 카드를 누르면 PROCESS로, '상세 보기' 버튼을 누르면 상세 창이 열립니다.
    <article ref={ref} className="card" data-id={project.id} onMouseEnter={() => onPick(project.id)} onFocus={() => onPick(project.id)} onMouseMove={tilt} onMouseLeave={level}>
      <span className="meta">
        <span className="label">{project.period}</span>
        <span className="tag">{project.type}</span>
      </span>
      <h3>
        <a className="card-link" href="#process" onClick={openPress(project.id)}>
          {project.title}
        </a>
      </h3>
      <p className="deck">{project.summary}</p>
      <p>{project.result}</p>
      <p className="label">역할: {project.role}</p>
      <span className="frame">
        {showImages && project.cover ? (
          <img className="cover" src={project.cover.src} alt={project.cover.alt} />
        ) : (
          <Placeholder label={`${project.title} 대표 이미지`} />
        )}
      </span>
      <a className="btn" href={`#/project/${project.id}`} aria-label={`${project.title} 상세 보기`}>
        <BtnFace>상세 보기</BtnFace>
      </a>
    </article>
  )
}

export default function Home() {
  // 마우스를 올린 프로젝트. 아래 ARCHIVE가 이 프로젝트의 장면만 보여줍니다(처음에는 첫 번째 프로젝트).
  const [picked, setPicked] = useState(projects[0].id)
  return (
    <>
      {/* S01 첫 화면 */}
      <Front />

      {/* S02 대표 프로젝트 */}
      <section id="work">
        <SectionTitle no="02" page="2">Work</SectionTitle>
        <div className="cards">
          {projects.map((project) => (
            <Card key={project.id} project={project} onPick={setPicked} />
          ))}
        </div>
        <Archive picked={picked} />
        <Folio name="Work" />
      </section>
    </>
  )
}

