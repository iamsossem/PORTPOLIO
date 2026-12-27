import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import Intro from './components/Intro.jsx'
import { reducedMotion, useNight } from './hooks/motion.js'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Dock from './components/Dock.jsx'
import Header from './components/Header.jsx'
import Home from './components/Home.jsx'
import Menu from './components/Menu.jsx'
import Process from './components/Process.jsx'
import ProjectDetail from './components/ProjectDetail.jsx'
import { projects } from './data/projects.js'
import { navItems } from './data/site.js'

const findProject = (hash) => projects.find((p) => hash === `#/project/${p.id}`)

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  const [menuOpen, setMenuOpen] = useState(false)
  // 상세를 열기 전 스크롤 위치 (주소로 바로 들어온 경우는 null)
  const returnY = useRef(null)
  // 상세의 '연락하기'처럼, 닫으면서 다른 섹션으로 갈 때의 목적지
  const nextSection = useRef(null)
  const project = findProject(hash)
  const [night, toggleNight] = useNight()
  const lenis = useRef(null)

  // 부드러운 스크롤. 움직임 줄이기를 켠 사용자에게는 쓰지 않습니다.
  useEffect(() => {
    if (reducedMotion()) return undefined
    lenis.current = new Lenis({ autoRaf: true, lerp: 0.12 })
    return () => lenis.current.destroy()
  }, [])
  const wasOpen = useRef(Boolean(project))
  // 상세를 연 카드와 마지막으로 본 프로젝트 (닫으면 초점을 되돌립니다)
  const opener = useRef(null)
  const lastId = useRef(project?.id)
  if (project) lastId.current = project.id

  useEffect(() => {
    // 닫을 때 위치는 아래에서 직접 되돌립니다.
    window.history.scrollRestoration = 'manual'
    const onHashChange = (event) => {
      const from = new URL(event.oldURL).hash
      const to = window.location.hash
      if (!findProject(from) && findProject(to)) {
        returnY.current = window.scrollY
        opener.current = document.activeElement
      }
      setHash(to)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // #contact 같은 섹션 주소로 바로 들어온 경우
  useEffect(() => {
    const { hash: initial } = window.location
    if (navItems.some((item) => item.href === initial)) document.querySelector(initial)?.scrollIntoView()
  }, [])

  // 상세가 열려 있는 동안 뒤 화면은 고정하고, 닫히면 위치를 맞춥니다.
  useEffect(() => {
    document.body.style.overflow = project ? 'hidden' : ''
    if (project) lenis.current?.stop()
    else lenis.current?.start()
    if (wasOpen.current && !project) {
      if (nextSection.current) document.querySelector(nextSection.current)?.scrollIntoView()
      else if (returnY.current !== null) window.scrollTo(0, returnY.current)
      else document.querySelector(window.location.hash || '#work')?.scrollIntoView()
      if (!nextSection.current) {
        const card = document.querySelector(`.card[data-id="${lastId.current}"] .btn`)
        const target = opener.current?.closest?.('.card') ? opener.current : card
        target?.focus({ preventScroll: true })
      }
      opener.current = null
      nextSection.current = null
      returnY.current = null
    }
    wasOpen.current = Boolean(project)
  }, [project])

  const closeDetail = () => {
    if (returnY.current !== null) {
      window.history.back()
      return
    }
    window.history.replaceState(null, '', '#work')
    setHash('#work')
  }

  // ESC·닫기로 메뉴를 닫으면 초점을 메뉴 버튼으로 되돌립니다.
  const closeMenu = () => {
    setMenuOpen(false)
    requestAnimationFrame(() => document.querySelector('.menu-button')?.focus())
  }

  const goContact = () => {
    nextSection.current = '#contact'
    window.location.hash = 'contact'
  }

  return (
    <>
      <Intro />
      <div inert={Boolean(project) || menuOpen}>
        <Header onOpenMenu={() => setMenuOpen(true)} />
        <main>
          <Home />
          <Process />
          <About />
          <Contact />
        </main>
        <Dock />
      </div>
      {project && <ProjectDetail project={project} onClose={closeDetail} onContact={goContact} />}
      {menuOpen && <Menu night={night} onTheme={toggleNight} onClose={closeMenu} onSelect={() => setMenuOpen(false)} />}
    </>
  )
}

