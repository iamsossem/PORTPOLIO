import { useEffect } from 'react'
import { useDialog } from '../hooks/dialog.js'
import { projects } from '../data/projects.js'
import CaseBlocks from './CaseBlocks.jsx'
import ExternalAction from './ExternalAction.jsx'
import Dock from './Dock.jsx'
import { Btn } from './Btn.jsx'
import { showImages, site } from '../data/site.js'
import { reducedMotion, useDetailMotion } from '../hooks/motion.js'
import '../styles/detail.css'

// 신문의 속지(기사면): 면 머리 → 큰 제목과 리드 사진 → 장별 기사 → 다음 프로젝트
const CHAPTERS = [
  { en: 'Screens', ko: '핵심 화면', blocks: (p) => p.screens },
  { en: 'Problem', ko: '문제', blocks: (p) => p.problem },
  { en: 'Solution', ko: '해결 과정', blocks: (p) => p.solution },
  { en: 'Result', ko: '결과와 회고', blocks: (p) => p.wrapup },
]
const NAV = ['개요', ...CHAPTERS.map((c) => c.ko)]
const today = () => new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }).format(new Date())

// P05 · S09 ~ S13
export default function ProjectDetail({ project, onClose, onContact }) {
  const ref = useDialog(onClose)
  const index = projects.indexOf(project)
  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]

  useEffect(() => {
    ref.current.scrollTop = 0
  }, [project, ref])
  const current = useDetailMotion(ref, project.id)

  const show = (i) =>
    ref.current.querySelector(`[data-chapter="${i}"]`).scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' })

  // 이전·다음은 기록을 바꿔치기해서, 닫으면 처음 보던 위치로 돌아갑니다.
  const go = (id) => window.location.replace(`#/project/${id}`)

  return (
    <article className="story" ref={ref} data-lenis-prevent tabIndex={-1} role="dialog" aria-modal="true" aria-label={project.title}>
      <header className="story-head">
        <div className="story-bar">
          <span className="story-logo">{site.name}</span>
          <span className="story-crumb">WORK › {project.title}</span>
          <button type="button" className="square close" onClick={onClose} aria-label="닫기">
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <nav className="story-nav" aria-label="프로젝트 차례">
          {NAV.map((name, i) => (
            <button key={name} type="button" aria-current={i === current ? 'true' : undefined} onClick={() => show(i)}>
              {name}
            </button>
          ))}
        </nav>
        <span className="progress" aria-hidden="true" />
      </header>

      <div key={project.id} className="page">
        <p className="folio-line">
          <span>{today()}</span>
          <span>WORK면 · 제{index + 1}호</span>
          <span>P. {index + 2}</span>
        </p>

        <div data-chapter="0">
          <div className="lede" data-rv>
            <p className="kicker-line">
              <span className="tag">{project.type}</span> {project.title}
            </p>
            <h2>{project.summary}</h2>
            <p className="standfirst">{project.brief.solution}</p>
            <p className="byline">
              <b>글·디자인 {site.person}</b>
              <span>{project.period}</span>
              <span>{project.role}</span>
            </p>
            <div className="lede-links">
              <ExternalAction href={project.links.site} primary>구현 사이트 보기</ExternalAction>
              {[['피그마', project.links.figma], ['깃허브', project.links.github]].map(([name, href]) =>
                href ? (
                  <ExternalAction key={name} href={href}>{name} 보기</ExternalAction>
                ) : (
                  <Btn key={name} disabled icon="…">{name} 링크 준비 중</Btn>
                ),
              )}
            </div>
          </div>

          <div className="front-grid">
            <figure className="lead-photo" data-rv>
              {showImages && project.cover ? <img src={project.cover.src} alt={project.cover.alt} /> : <div className="placeholder">대표 화면</div>}
              <figcaption>▲ {project.cover?.alt}</figcaption>
            </figure>
            <aside className="glance" aria-label="이 프로젝트 한눈에" data-rv>
              <h3>이 프로젝트 한눈에</h3>
              {project.highlight && (
                <div className="glance-figure">
                  {project.highlight.figure && <strong>{project.highlight.figure}</strong>}
                  {project.highlight.figure && <p>{project.highlight.caption}</p>}
                  <p className={project.highlight.figure ? 'swap-line' : 'swap-line lead'}>
                    <s>{project.highlight.swap[0]}</s> → <b>{project.highlight.swap[1]}</b>
                  </p>
                  {!project.highlight.figure && <p>{project.highlight.caption}</p>}
                  {project.highlight.note && <p className="glance-note">{project.highlight.note}</p>}
                </div>
              )}
              <ul className="chips" aria-label="사용 도구">
                {project.tools.split(' · ').map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>

        {CHAPTERS.map((chapter, c) => (
          <section key={chapter.en} className="sec" data-chapter={c + 1} aria-label={chapter.ko}>
            <div className="sec-head">
              <span>0{c + 1}</span>
              <p lang="en">{chapter.en}</p>
              <b>{chapter.ko}</b>
            </div>
            <div className="sec-body">
              <CaseBlocks blocks={chapter.blocks(project)} />
            </div>
          </section>
        ))}

        <div className="more" data-rv>
          <h3>다음 프로젝트</h3>
          <button type="button" className="more-card" onClick={() => go(next.id)}>
            {showImages && next.cover && <img src={next.cover.src} alt="" />}
            <span>
              <em>{next.type}</em>
              <b>{next.title}</b>
              {next.summary}
            </span>
          </button>
          {prev.id !== next.id && (
            <div className="more-actions">
              <Btn onClick={() => go(prev.id)} icon="←">이전 프로젝트</Btn>
            </div>
          )}
        </div>
      </div>
      <Dock onContact={onContact} />
    </article>
  )
}








