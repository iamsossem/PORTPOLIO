# 소스 코드 전문

이 문서의 파일을 같은 경로에 그대로 만들면 같은 사이트가 된다.

## 만드는 순서

1. 빈 폴더에 아래 파일들을 제목의 경로대로 만든다.
2. `03-site-mood.md` 목록의 이미지를 `src/assets/`에, PDF를 `public/`에 넣는다.
3. `npm install` → `npm run dev` → `http://localhost:5173/portfolio/`
4. 배포할 때는 `.github/workflows/deploy.yml`을 만들고 GitHub Pages의 Source를 GitHub Actions로 둔다.

- 설치 버전은 `package.json`의 범위를 따른다. 잠금 파일(`package-lock.json`)은 담지 않았으므로 나중에 설치하면 패키지 버전이 조금 달라질 수 있다.

## `package.json`

~~~~json
{
  "name": "portfolio",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@fontsource/courier-prime": "^6.0.0",
    "@fontsource/instrument-serif": "^6.0.0",
    "@fontsource/noto-serif-kr": "^6.0.0",
    "@fontsource/playfair-display": "^6.0.1",
    "lenis": "^1.3.32",
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^6.4.0",
    "vite": "^8.4.6"
  }
}
~~~~

## `vite.config.js`

~~~~js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/portfolio/',
  plugins: [react()],
})
~~~~

## `index.html`

~~~~html
<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>STELLA's PORTFOLIO | UI/UX 디자이너 · 웹퍼블리셔</title>
    <meta name="description" content="디자인에서 구현까지 연결하는 UI/UX 디자이너 · 웹퍼블리셔의 포트폴리오입니다." />
    <meta name="theme-color" content="#D9D0C4" />
    <meta property="og:title" content="STELLA's PORTFOLIO | UI/UX 디자이너 · 웹퍼블리셔" />
    <meta property="og:description" content="디자인에서 구현까지 연결하는 UI/UX 디자이너 · 웹퍼블리셔의 포트폴리오입니다." />
    <meta property="og:type" content="website" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  </head>
  <body>
    <div id="root"></div>
    <noscript>
      <h1>STELLA's PORTFOLIO</h1>
      <p>UI/UX 디자이너 · 웹퍼블리셔</p>
      <p>이 사이트는 자바스크립트를 켜야 볼 수 있습니다. 이메일: stella@example.com</p>
    </noscript>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
~~~~

## `.gitignore`

~~~~
node_modules
dist
_to_delete
Claude outputs
PROJECT_CONTEXT_TEMPLATE.md
_backup_1227
~~~~

## `public/favicon.svg`

~~~~xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" xmlns:c2pa="http://c2pa.org/manifest"><rect width="64" height="64" fill="#E3DCCD"/><text x="32" y="48" font-family="Georgia, serif" font-size="48" text-anchor="middle" fill="#26231F">S</text><metadata><c2pa:manifest>AAAWgmp1bWIAAAAeanVtZGMycGEAEQAQgAAAqgA4m3EDYzJwYQAAABZcanVtYgAAAEdqdW1kYzJtYQARABCAAACqADibcQN1cm46YzJwYTpiYzJkYTIzYy1iMjFiLTRmYTItYmZlZC1hY2FmZDQxMmVhMjMAAAADl2p1bWIAAAApanVtZGMyYXMAEQAQgAAAqgA4m3EDYzJwYS5hc3NlcnRpb25zAAAAALxqdW1iAAAARGp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuaW5ncmVkaWVudC52MwAAAAAYYzJzaC2ijAacBS9JlUtQLrCp8SkAAABwY2JvcqNpZGM6Zm9ybWF0bWltYWdlL3N2Zyt4bWxqaW5zdGFuY2VJRHgseG1wOmlpZDozZDg4MGVmMy0wMDIwLTQxYTYtOGVlNy1jOGY3NmZiMjkxMjVscmVsYXRpb25zaGlwaHBhcmVudE9mAAAB4mp1bWIAAABBanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5hY3Rpb25zLnYyAAAAABhjMnNotRvYKfywFaEsYb87kvh2VwAAAZljYm9yomdhY3Rpb25zgqJmYWN0aW9ua2MycGEub3BlbmVkanBhcmFtZXRlcnOha2luZ3JlZGllbnRzgaJjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFgg/J7iJhfXwD/HXrBXm2r49pFZwSsY00fQ+Tgz5JZizc+kZmFjdGlvbngdY29tLmFudGhyb3BpYy5jbGF1ZGUucHJvdmlkZWRqcGFyYW1ldGVyc6F4H2NvbS5hbnRocm9waWMub3JpZ2luLWNvbmZpZGVuY2VndW5rbm93bmtkZXNjcmlwdGlvbnhmQ2xhdWRlIHByb3ZpZGVkIHRoaXMgZmlsZSBhdCB0aGUgcmVxdWVzdCBvZiBhIHVzZXIgYW5kIG1heSBoYXZlIGNyZWF0ZWQgb3IgbW9kaWZpZWQgdGhlIGZpbGUgY29udGVudHMubXNvZnR3YXJlQWdlbnShZG5hbWVmQ2xhdWRlcmFsbEFjdGlvbnNJbmNsdWRlZPUAAADIanVtYgAAAEBqdW1kY2JvcgARABCAAACqADibcRNjMnBhLmhhc2guZGF0YQAAAAAYYzJzaPRn0y3JdVV8CBAblkZaEbgAAACAY2JvcqVjYWxnZnNoYTI1NmNwYWRMAAAAAAAAAAAAAAAAZGhhc2hYICvyKvWGH1bpgfMQ8qSpWMIIFPIHnEOg67Mwb7/4tp7uZG5hbWVuanVtYmYgbWFuaWZlc3RqZXhjbHVzaW9uc4GiZXN0YXJ0GQEUZmxlbmd0aBkeBAAAAj5qdW1iAAAAJ2p1bWRjMmNsABEAEIAAAKoAOJtxA2MycGEuY2xhaW0udjIAAAACD2Nib3KlY2FsZ2ZzaGEyNTZpc2lnbmF0dXJleE1zZWxmI2p1bWJmPS9jMnBhL3VybjpjMnBhOmJjMmRhMjNjLWIyMWItNGZhMi1iZmVkLWFjYWZkNDEyZWEyMy9jMnBhLnNpZ25hdHVyZWppbnN0YW5jZUlEeCx4bXA6aWlkOjRiNDAxYjBkLTJiMmQtNDJjYS1iZGFkLTA5ZmMxMjI0MjM2NHJjcmVhdGVkX2Fzc2VydGlvbnODomN1cmx4LXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaW5ncmVkaWVudC52M2RoYXNoWCD8nuImF9fAP8desFebavj2kVnBKxjTR9D5ODPklmLNz6JjdXJseCpzZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmFjdGlvbnMudjJkaGFzaFggx/5XQ1uji7sMFgG29gwuTuK+Qu78micg0QtxSffX0nKiY3VybHgpc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5oYXNoLmRhdGFkaGFzaFggE8QZhH11A2KJSeBXhYRuHYf1WGFa5E+sYCm6xMVYdgV0Y2xhaW1fZ2VuZXJhdG9yX2luZm+jZG5hbWVvQW50aHJvcGljIEZpbGVzZ3ZlcnNpb25lMS4wLjBrc3BlY1ZlcnNpb25lMi40LjAAABA4anVtYgAAAChqdW1kYzJjcwARABCAAACqADibcQNjMnBhLnNpZ25hdHVyZQAAABAIY2JvctKEWQISogEmGCFZAgowggIGMIIBjaADAgECAhRA5aAK7sI50L64g/oGQgU9Z1UTADAKBggqhkjOPQQDAzBJMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEuMCwGA1UEAxMlQW50aHJvcGljIENvbnRlbnQgQ3JlZGVudGlhbHMgUm9vdCBDQTAeFw0yNjA4MDcxODQzNTZaFw0yODA4MDYxOTQzNTZaMEQxFzAVBgNVBAoTDkFudGhyb3BpYywgUEJDMSkwJwYDVQQDEyBBbnRocm9waWMgQ2xhdWRlIENvbnRlbnQgU2lnbmluZzBZMBMGByqGSM49AgEGCCqGSM49AwEHA0IABJh6CmvLUBgFFNU0vUKlOVtE6djd17L5SuwX0LemFisBM3dkd/3cyjxFA3Qo5S46fX0/ihY0VZ7mfb9KF703t5OjWDBWMA4GA1UdDwEB/wQEAwIHgDAVBgNVHSUEDjAMBgorBgEEAYPoXgIBMAwGA1UdEwEB/wQCMAAwHwYDVR0jBBgwFoAUzlHiBIFOZFsj+OPEz5o+nMHXXMIwCgYIKoZIzj0EAwMDZwAwZAIwMXMdFJ4BetLLVY7ORuE9noqbbAZOZn/aArXyTwFAZfKrPzxF2vPoJNf1+UCdg1XGAjBwX1zd9WGqYkqmL5SFqw1QySjr1zJfpJM9+1rdDwSPLMOPOjKuiXjoU/pUUeG9RwmhY3BhZFkNngAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPZYQK1ddGhgBXkd3JyI0fxdZfJFLQu39uloRI1+yebQ+NgFVSZQc878fAt9KqgfdN1n8CtBhTKepODMtROSPJMlPH4=</c2pa:manifest></metadata></svg>
~~~~

## `src/main.jsx`

~~~~jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/courier-prime/400.css'
import '@fontsource/playfair-display/400.css'
import '@fontsource/playfair-display/400-italic.css'
import '@fontsource/noto-serif-kr/400.css'
import '@fontsource/noto-serif-kr/600.css'
import '@fontsource/noto-serif-kr/700.css'
import '@fontsource/noto-serif-kr/900.css'
import './styles/main.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
~~~~

## `src/App.jsx`

~~~~jsx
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
~~~~

## `src/press.js`

~~~~js
// Work 카드와 ARCHIVE에서 PROCESS 지면의 원하는 판·면을 엽니다.
export const openPress = (id, step = 0) => (event) => {
  // 새 탭으로 열기 같은 조합키 클릭은 브라우저에 맡깁니다.
  if (event.metaKey || event.ctrlKey || event.shiftKey) return
  event.preventDefault()
  window.dispatchEvent(new CustomEvent('press:open', { detail: { id, step } }))
}
~~~~

## `src/components/About.jsx`

~~~~jsx
import { Fragment, useState } from 'react'
import SectionTitle, { Folio } from './SectionTitle.jsx'
import { Btn } from './Btn.jsx'
import { useInk } from '../hooks/motion.js'
import { site } from '../data/site.js'

// [[ ]] 로 감싼 말은 먹칠해 두었다가, 올리거나 누르면 보입니다.
const text =
  '디자인에서 구현까지 연결해 작업합니다. 화면을 그리기 전에 누가 [[어디에서 막히는지]] 먼저 확인하고, 색과 글자와 간격의 기준을 세운 뒤, 직접 코드로 옮깁니다. AI를 쓸 때는 [[무엇을 맡기고]] 무엇을 직접 정했는지 설명합니다.'

function Secret({ children }) {
  const [open, setOpen] = useState(false)
  return (
    <button type="button" className={open ? 'secret open' : 'secret'} aria-pressed={open} onClick={() => setOpen(!open)}>
      {children}
    </button>
  )
}

export default function About() {
  const ref = useInk()
  const tokens = text.split(/(\[\[.*?\]\])/).filter(Boolean)
  return (
    <section id="about">
      <SectionTitle no="04" page="4">About</SectionTitle>
      <div className="profile">
        <div>
          <p className="label">FOREWORD</p>
          <figure>
            <span className="portrait" aria-hidden="true">S</span>
            <figcaption className="label">{site.person} · UI/UX 디자이너 · 웹퍼블리셔</figcaption>
          </figure>
        </div>
        <div>
          <p className="foreword" ref={ref}>
            {tokens.map((token, i) =>
              token.startsWith('[[') ? (
                <Secret key={i}>{token.slice(2, -2)}</Secret>
              ) : (
                <Fragment key={i}>
                  {token.split(/(\s+)/).map((word, j) => (word.trim() ? <span key={j} className="w">{word}</span> : word))}
                </Fragment>
              ),
            )}
          </p>
          <p className="note label">먹칠한 곳은 마우스를 올리거나 누르면 읽을 수 있습니다.</p>
          <blockquote>
            AI는 도구로 쓰고,
            <br />
            판단은 직접 합니다.
          </blockquote>
          <div className="row">
            <Btn href="#contact" icon="✉">연락하기</Btn>
            {site.resumeUrl && <Btn href={site.resumeUrl} download icon="↓">이력서 내려받기</Btn>}
          </div>
        </div>
      </div>
      <div className="infobox">
        <div>
          <h3>먼저 불편을 찾습니다</h3>
          <p>'비치중' 한 단어에서 출발해, 기존 검색 화면에서 막히는 곳 3가지를 표시했습니다.</p>
        </div>
        <div>
          <h3>디자인을 직접 구현합니다</h3>
          <p>두 프로젝트 모두 React로 만들어 GitHub Pages에 배포했습니다.</p>
        </div>
        <div>
          <h3>써 보게 하고 고칩니다</h3>
          <p>테스트에서 1명이 멈칫한 것을 보고, 책 표지 위에 대출 상태를 한 번 더 붙였습니다.</p>
        </div>
      </div>
      <div className="infobox">
        <div>
          <h3>역량</h3>
          <p>문제 정의 · 정보 구조 · 와이어프레임 · 디자인 시스템 · 반응형 구현 · 사용성 테스트</p>
        </div>
        <div>
          <h3>도구</h3>
          <p>Figma · Claude · Antigravity · React · Vite · After Effects · Premiere Pro</p>
        </div>
        <div>
          <h3>작업</h3>
          <p>수원시 도서관 (UI/UX 개선) · 골라담냥 (고양이 간식 정기배송)</p>
        </div>
      </div>
      <Folio name="About" />
    </section>
  )
}
~~~~

## `src/components/Archive.jsx`

~~~~jsx
import { BtnFace } from './Btn.jsx'
import { openPress } from '../press.js'

// 요약의 종류에 맞는 PROCESS 면: 문제 → 01, 해결 → 04, 검증 → 05
const sheet = { 문제: 0, 해결: 3, 검증: 4 }

// 두 프로젝트의 장면을 짧은 기사로 모았습니다. 내용은 케이스 스터디에서 옮긴 것입니다.
const notes = [
  ['suwon-library', '수원시 도서관', '문제', "'비치중'만으로는 알기 어려워요", '말과 아이콘만으로는 지금 빌릴 수 있는지 판단하기 어려웠습니다.'],
  ['golla-damnyang', '골라담냥', '문제', '두 마리 입맛이 달라요', '매달 간식을 고르는 일이 부담이 되는 지점에서 출발했습니다.'],
  ['suwon-library', '수원시 도서관', '해결', '상태를 쉬운 말로', '대출 상태를 쉬운 말로 적고 반납예정일과 예약 버튼을 함께 보여줍니다.'],
  ['golla-damnyang', '골라담냥', '해결', '8칸 도시락에 담기', '도시락에 담고, 로그인 없이 3칸만 적어 신청합니다.'],
  ['suwon-library', '수원시 도서관', '검증', '4명 모두 예약 완료', '와이어프레임 테스트에서 동료 4명이 모두 예약까지 마쳤습니다.'],
  ['golla-damnyang', '골라담냥', '검증', '테스트 케이스 29개', '상·중 테스트 케이스로 핵심 흐름이 끝까지 이어지는 것을 확인했습니다.'],
]

export default function Archive({ picked }) {
  const shown = picked ? notes.filter(([id]) => id === picked) : notes
  const name = picked && shown[0][1]
  return (
    <div className="archive">
      <h3 className="label">ARCHIVE · {name ? `${name}의 장면들` : '지난 장면들'}</h3>
      <ul aria-label="지난 장면들">
        {shown.map(([id, project, kind, title, text]) => (
          <li key={title}>
            <p className="meta">
              <span className="label">{project}</span>
              <span className="tag">{kind}</span>
            </p>
            <h4>{title}</h4>
            <p>{text}</p>
            <a className="btn" href="#process" onClick={openPress(id, sheet[kind])} aria-label={`${project} 과정 보기: ${title}`}>
              <BtnFace icon="↗">과정 보기</BtnFace>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
~~~~

## `src/components/Btn.jsx`

~~~~jsx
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
~~~~

## `src/components/CaseBlocks.jsx`

~~~~jsx
import { showImages } from '../data/site.js'

// 케이스 스터디의 글·표·그림을 웹 지면의 구성 요소(카드, 흐름도, 화면 틀)로 그립니다.
// 모양은 내용의 머리말(표 첫 칸, 'Before:' 같은 말)을 보고 고릅니다.

const Box = ({ className, children }) => (
  <div className={className} data-rv>
    {children}
  </div>
)

function Figure({ block, shape = 'window' }) {
  if (!showImages || !block.src) return <div className="placeholder">{block.label}</div>
  return (
    <figure className={`shot ${shape}`} data-rv>
      {shape === 'phone' ? (
        <div className="device" tabIndex={0} role="region" aria-label={`${block.label} (위아래로 스크롤)`}>
          <img src={block.src} alt={block.alt} loading="lazy" />
        </div>
      ) : (
        <div className="frame-box">
          {shape === 'window' && <span className="dots" aria-hidden="true" />}
          <img src={block.src} alt={block.alt} loading="lazy" />
        </div>
      )}
      <figcaption>▲ {block.label}</figcaption>
    </figure>
  )
}

// 점검 캡처: 문제를 하나씩 보여 주고, 그때마다 번호가 한 번 커졌다 작아집니다.
function Audit({ block }) {
  return (
    <figure className="audit">
      <div className="audit-screen" data-rv>
        <div className="audit-crop">
          <img src={block.src} alt={block.alt} loading="lazy" />
          {block.marks.map((mark, i) => (
            <b key={mark.text} className="mark" style={{ left: `${mark.x}%`, top: `${mark.y}%`, '--i': i }} aria-hidden="true">{i + 1}</b>
          ))}
          <span className="audit-cue" aria-hidden="true" data-rv />
        </div>
      </div>
      <ol className="audit-list">
        {block.marks.map((mark, i) => (
          <li key={mark.text} style={{ '--i': i, '--x': mark.x, '--y': mark.y }}>
            <i className="guide" aria-hidden="true" />
            <b aria-hidden="true">{i + 1}</b>
            {mark.text}
          </li>
        ))}
      </ol>
      <figcaption>▲ {block.label}</figcaption>
    </figure>
  )
}

const Flow = ({ steps }) => (
  <ol className="flow" data-rv>
    {steps.map((step) => (
      <li key={step}>{step.trim()}</li>
    ))}
  </ol>
)

function Text({ text }) {
  const hypo = text.match(/^IF (.+) THEN (.+)$/)
  if (hypo) {
    return (
      <Box className="hypo">
        <p><b>IF</b>{hypo[1]}</p>
        <span aria-hidden="true">→</span>
        <p><b>THEN</b>{hypo[2]}</p>
      </Box>
    )
  }
  const quote = text.match(/^(.+?) — “(.+)”$/)
  if (quote) {
    return (
      <figure className="pull" data-rv>
        <blockquote>“{quote[2]}”</blockquote>
        <figcaption>{quote[1]}</figcaption>
      </figure>
    )
  }
  if (text.startsWith('색:')) {
    const colors = [...text.matchAll(/([\w-]+) (#[0-9A-Fa-f]{6})/g)]
    return (
      <ul className="swatches" data-rv>
        {colors.map(([, name, hex]) => (
          <li key={name}>
            <span style={{ background: hex }} aria-hidden="true" />
            <b>{name}</b>
            {hex}
          </li>
        ))}
      </ul>
    )
  }
  if (text.startsWith('P0 ')) {
    return (
      <ul className="legend" data-rv>
        {text.split(' · ').map((part) => (
          <li key={part}><b>{part.slice(0, 2)}</b>{part.slice(3)}</li>
        ))}
      </ul>
    )
  }
  const note = text.match(/^(한계|대상|기술 스택|멈칫한 지점|범위|목표|성공 기준)(?:: | · )(.+)$/)
  if (note) {
    return (
      <Box className="note-box">
        <b>{note[1]}</b>
        <p>{note[2]}</p>
      </Box>
    )
  }
  if (text.split('→').length > 2 && !text.includes('.')) return <Flow steps={text.split('→')} />
  if (text.split(' · ').length > 3 && !text.includes('. ')) {
    return (
      <ul className="chips" data-rv>
        {text.split(' · ').map((part) => (
          <li key={part}>{part}</li>
        ))}
      </ul>
    )
  }
  return <p className="body" data-rv>{text}</p>
}

const split = (item) => {
  const at = item.indexOf(': ')
  return at > 0 && at < 34 ? [item.slice(0, at), item.slice(at + 2)] : [null, item]
}

function Points({ items }) {
  const heads = items.map((item) => split(item)[0])
  const kind = heads.every((h) => h === 'Before' || h === 'After') ? 'compare' : heads[0] === 'Keep' ? 'kpt' : 'points'
  return (
    <ul className={kind} data-rv>
      {items.map((item) => {
        const [head, body] = split(item)
        return (
          <li key={item} data-head={head ?? undefined}>
            {head && <b>{head}</b>}
            <p>{body}</p>
          </li>
        )
      })}
    </ul>
  )
}

const Pair = ({ label, children }) => (
  <p className="pair">
    <span>{label}</span>
    {children}
  </p>
)

function Data({ head, rows }) {
  const label = `${head.join(', ')} 정리`
  switch (head[0]) {
    case '찾은 문제':
      return (
        <ul className="cards3" aria-label={label} data-rv>
          {rows.map(([title, why, level, scope, reason]) => (
            <li key={title} className={scope === '보류' ? 'card-item hold' : 'card-item'}>
              <p className="card-top"><b className="badge">{level}</b><em className="stamp-mark">{scope}</em></p>
              <h4>{title}</h4>
              <Pair label="근거">{why}</Pair>
              {reason && <Pair label="이유">{reason}</Pair>}
            </li>
          ))}
        </ul>
      )
    case '번호':
      return (
        <ul className="cards2" aria-label={label} data-rv>
          {rows.map(([no, type, title, text]) => (
            <li key={no} className="card-item">
              <p className="card-top"><b className="big-no">{no}</b><em className="stamp-mark">{type}</em></p>
              <h4>{title}</h4>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      )
    case '단계':
      // 여정: 번호를 선으로 이어 왼쪽에서 오른쪽으로(좁은 화면은 위에서 아래로) 흐름을 보여 줍니다.
      return (
        <div className="journey-wrap">
          <ol className="journey" aria-label="사용 여정">
            {rows.map(([step, think, act, chance], i) => (
              <li key={step} className={i === rows.length - 1 ? 'end' : undefined} style={{ '--i': i }}>
                <b className="node" aria-hidden="true">{i + 1}</b>
                {i < rows.length - 1 && <i className="link" aria-hidden="true" />}
                <div className="stage">
                  <h4>{step}</h4>
                  <p className="bubble">{think}</p>
                  <Pair label={head[2]}>{act}</Pair>
                </div>
                <p className="chance"><span>{head[3]}</span>{chance}</p>
              </li>
            ))}
          </ol>
          <span className="audit-cue" aria-hidden="true" data-rv />
        </div>
      )
    case 'As-is':
      return (
        <ul className="changes" aria-label={label} data-rv>
          {rows.map(([before, after, how]) => (
            <li key={before}>
              <Pair label="Before">{before}</Pair>
              <span className="arrow" aria-hidden="true">→</span>
              <Pair label="After">{after}</Pair>
              <p className="how">{how}</p>
            </li>
          ))}
        </ul>
      )
    case '과업':
      return (
        <ul className="cards3" aria-label={label} data-rv>
          {rows.map(([task, what, score]) => {
            const [done, all] = score.split('/').map(Number)
            return (
              <li key={task} className="card-item score">
                <strong>{score}</strong>
                <span className="pips" aria-hidden="true">
                  {Array.from({ length: all }, (_, i) => (
                    <i key={i} className={i < done ? 'full' : undefined} />
                  ))}
                </span>
                <h4>{task}</h4>
                <p>{what}</p>
              </li>
            )
          })}
        </ul>
      )
    case '순서':
      return (
        <ol className="steps-line" aria-label="사용 흐름" data-rv>
          {rows.map(([no, text]) => (
            <li key={no}><b>{no}</b>{text}</li>
          ))}
        </ol>
      )
    default:
      return (
        <ul className="verdicts" aria-label={label} data-rv>
          {rows.map((row) => (
            <li key={row[0]}>
              <h4>{row[0]}</h4>
              {row.slice(1, head[0] === '테스트 케이스' ? row.length : -1).map((cell, i) => (
                <Pair key={cell} label={head[i + 1]}>{cell}</Pair>
              ))}
              <em className="stamp-mark">{head[0] === '테스트 케이스' ? '✓ 테스트' : row[row.length - 1]}</em>
            </li>
          ))}
        </ul>
      )
  }
}

export default function CaseBlocks({ blocks }) {
  const out = []
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i]
    const key = i
    if (b.marks && showImages) {
      out.push(<Audit key={key} block={b} />)
    } else if (b.shape === 'phone' && b.label.startsWith('STEP')) {
      const steps = []
      while (blocks[i]?.shape === 'phone') {
        steps.push([blocks[i], blocks[i + 1]])
        i += 2
      }
      i--
      out.push(
        <div key={key} className="trio">
          {steps.map(([img, text]) => (
            <div key={img.label}>
              <Figure block={img} shape="phone" />
              <p>{text.text}</p>
            </div>
          ))}
        </div>,
      )
    } else if (b.shape === 'phone' && blocks[i + 1]?.kind === 'list') {
      out.push(
        <div key={key} className="annotated">
          <Figure block={b} shape="phone" />
          <Points items={blocks[++i].items} />
        </div>,
      )
    } else if (b.shape === 'narrow') {
      const photos = [b]
      while (blocks[i + 1]?.shape === 'narrow') photos.push(blocks[++i])
      out.push(
        <div key={key} className={`photo-row n${photos.length}`}>
          {photos.map((photo) => (
            <Figure key={photo.label} block={photo} shape="photo" />
          ))}
        </div>,
      )
    } else if (b.kind === 'h') out.push(<h3 key={key} className="sub" data-rv>{b.text}</h3>)
    else if (b.kind === 'p') out.push(<Text key={key} text={b.text} />)
    else if (b.kind === 'list') out.push(<Points key={key} items={b.items} />)
    else if (b.kind === 'table') out.push(<Data key={key} head={b.head} rows={b.rows} />)
    else if (b.kind === 'stats')
      out.push(
        <ul key={key} className="numbers" data-rv>
          {b.items.map(([value, name, noteText, source]) => (
            <li key={name}>
              <strong>{value}</strong>
              <h4>{name}</h4>
              <p>{noteText}</p>
              <cite>{source}</cite>
            </li>
          ))}
        </ul>,
      )
    else out.push(<Figure key={key} block={b} shape={b.shape === 'phone' ? 'phone' : 'window'} />)
  }
  return out
}
~~~~

## `src/components/Contact.jsx`

~~~~jsx
import { useState } from 'react'
import SectionTitle from './SectionTitle.jsx'
import { Btn } from './Btn.jsx'
import { site } from '../data/site.js'

// P04 · S07 연락, S08 푸터
export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <>
      <section id="contact">
        <SectionTitle no="05" page="5">Contact</SectionTitle>
        <div className="notice">
          <p>신입 UI/UX 디자이너·웹퍼블리셔로 지원합니다.<br />면접에서 작업 과정을 직접 설명드리겠습니다.</p>
          <dl>
            <dt>이름</dt>
            <dd>{site.person} (Stella)</dd>
            <dt>이메일</dt>
            <dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
            <dt>주소</dt>
            <dd>{site.address}</dd>
          </dl>
          <div className="row">
            <Btn onClick={copyEmail} primary icon="✉">이메일 복사</Btn>
            {site.resumeUrl && <Btn href={site.resumeUrl} download icon="↓">이력서 내려받기</Btn>}
          </div>
          <p role="status">{copied && '이메일 주소를 복사했습니다.'}</p>
        </div>
      </section>

      <footer>
        <span>STELLA</span>
        <a href={site.githubUrl} target="_blank" rel="noreferrer">깃허브</a>
        <a href={site.figmaUrl} target="_blank" rel="noreferrer">피그마</a>
        <a href="#top">처음으로 돌아가기 ↑</a>
      </footer>
    </>
  )
}
~~~~

## `src/components/Dock.jsx`

~~~~jsx
import { Btn } from './Btn.jsx'
import { site } from '../data/site.js'

// 화면 오른쪽 아래에 고정된 바로가기. onContact는 상세 창을 닫고 연락 영역으로 갈 때 씁니다.
export default function Dock({ onContact }) {
  const contact = onContact && ((event) => {
    event.preventDefault()
    onContact()
  })
  return (
    <aside className="dock" aria-label="바로가기">
      <Btn href={site.portfolioPdf} target="_blank" rel="noreferrer" icon="↗">전체 PDF 보기</Btn>
      <Btn href="#contact" icon="✉" primary onClick={contact}>연락하기</Btn>
    </aside>
  )
}
~~~~

## `src/components/ExternalAction.jsx`

~~~~jsx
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
~~~~

## `src/components/Front.jsx`

~~~~jsx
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
~~~~

## `src/components/Header.jsx`

~~~~jsx
import { site } from '../data/site.js'

export default function Header({ onOpenMenu }) {
  return (
    <header className="header">
      <a className="edition label" href="#top">
        VOL. 01
        <br />
        {site.place}
      </a>
      <div className="header-side">
        <span className="person">{site.person}</span>
        <button type="button" className="square menu-button" onClick={onOpenMenu} aria-label="메뉴">
          <span className="burger" aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
~~~~

## `src/components/Home.jsx`

~~~~jsx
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
~~~~

## `src/components/Intro.jsx`

~~~~jsx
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
~~~~

## `src/components/Menu.jsx`

~~~~jsx
import { useDialog } from '../hooks/dialog.js'
import { navItems, site } from '../data/site.js'

// M01 · S14 : 지면에 끼워 넣은 '목차' 별지
export default function Menu({ onClose, onSelect, night, onTheme }) {
  const ref = useDialog(onClose)
  return (
    <div className="menu-layer" data-lenis-prevent onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="menu" ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label="메뉴">
        <div className="menu-top">
          <span className="label">SUPPLEMENT</span>
          <button type="button" className="square" onClick={onTheme} aria-pressed={night} aria-label="야간판">
            <span aria-hidden="true">{night ? '☀' : '☾'}</span>
          </button>
          <button type="button" className="square close" onClick={onClose} aria-label="닫기">
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <p className="menu-title">CONTENTS</p>
        <p className="menu-sub label">이번 호 차례 · VOL. 01</p>
        <ol>
          {navItems.map((item, i) => (
            <li key={item.href}>
              <a href={item.href} onClick={onSelect}>
                <span className="label">0{i + 2}</span>
                <span className="menu-name">{item.label}</span>
                <span className="leader" aria-hidden="true" />
                <span className="label">{item.ko}</span>
              </a>
            </li>
          ))}
        </ol>
        <p className="menu-links label">
          <a href={site.githubUrl} target="_blank" rel="noreferrer">깃허브 —</a>
          <a href={site.figmaUrl} target="_blank" rel="noreferrer">피그마 —</a>
          <a href={`mailto:${site.email}`}>{site.email} —</a>
        </p>
      </div>
    </div>
  )
}
~~~~

## `src/components/Placeholder.jsx`

~~~~jsx
import { showImages } from '../data/site.js'

// 이미지가 있으면 보여주고, 파일이 없으면 자리표시 상자를 남깁니다.
export default function Placeholder({ label, src, alt, shape }) {
  if (!showImages || !src) return <div className="placeholder">{label}</div>
  return (
    <figure className={shape ? `media ${shape}` : 'media'}>
      <img src={src} alt={alt} loading="lazy" />
      <figcaption className="label">{label}</figcaption>
    </figure>
  )
}
~~~~

## `src/components/Process.jsx`

~~~~jsx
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
~~~~

## `src/components/ProjectDetail.jsx`

~~~~jsx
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
~~~~

## `src/components/SectionTitle.jsx`

~~~~jsx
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
~~~~

## `src/hooks/dialog.js`

~~~~js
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
~~~~

## `src/hooks/motion.js`

~~~~js
import { useEffect, useRef, useState } from 'react'

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp = (n) => Math.min(1, Math.max(0, n))

// 스크롤·창 크기가 바뀔 때마다(프레임당 한 번) 실행합니다. 스크롤 자체는 건드리지 않습니다.
export function useScroll(update) {
  useEffect(() => {
    if (reducedMotion()) return undefined
    let frame = 0
    const run = () => {
      frame = 0
      update()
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
  }, [update])
}

// 화면에 처음 들어올 때 한 번만 'printed'를 붙입니다. (흐린 인쇄 → 또렷하게)
export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (reducedMotion() || !('IntersectionObserver' in window)) return undefined
    el.classList.add('unprinted')
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.classList.add('printed')
        observer.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

// 소개 글: 읽어 내려가는 만큼 낱말에 잉크가 먹습니다.
export function useInk() {
  const ref = useRef(null)
  const [update] = useState(() => () => {
    const el = ref.current
    const words = el.querySelectorAll('.w')
    const progress = clamp((window.innerHeight * 0.9 - el.getBoundingClientRect().top) / (window.innerHeight * 0.5))
    const count = Math.round(progress * words.length)
    words.forEach((word, i) => word.classList.toggle('faint', i >= count))
  })
  useScroll(update)
  return ref
}

// 야간판: 종이와 잉크를 맞바꿉니다. 고른 값은 이 브라우저에만 기억합니다.
export function useNight() {
  const [night, setNight] = useState(() => {
    try {
      return localStorage.getItem('stella-night') === '1'
    } catch {
      return false
    }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = night ? 'night' : 'day'
    try {
      localStorage.setItem('stella-night', night ? '1' : '0')
    } catch {
      /* 저장하지 못해도 화면은 바뀝니다 */
    }
  }, [night])
  return [night, () => setNight((v) => !v)]
}

// 상세: 읽은 만큼 진행선, 지금 읽는 장 번호, 화면에 들어온 것부터 나타내기.
// 상세는 자체 스크롤을 쓰므로 그 상자를 기준으로 합니다.
export function useDetailMotion(ref, key) {
  const [chapter, setChapter] = useState(0)
  useEffect(() => {
    const root = ref.current
    let frame = 0
    const run = () => {
      frame = 0
      const max = root.scrollHeight - root.clientHeight
      root.style.setProperty('--progress', String(max > 0 ? clamp(root.scrollTop / max) : 0))
      const line = root.clientHeight * 0.4
      const found = [...root.querySelectorAll('[data-chapter]')].findLastIndex((el) => el.getBoundingClientRect().top < line)
      setChapter(Math.max(0, found))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(run)
    }
    run()
    root.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    let observer
    if ('IntersectionObserver' in window) {
      root.classList.add('motion')
      observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return
            entry.target.setAttribute('data-in', '')
            observer.unobserve(entry.target)
          }),
        { root, rootMargin: '0px 0px -12% 0px' },
      )
      root.querySelectorAll('[data-rv]').forEach((el) => observer.observe(el))
    }
    return () => {
      cancelAnimationFrame(frame)
      root.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      observer?.disconnect()
    }
  }, [ref, key])
  return chapter
}
~~~~

## `src/data/press.js`

~~~~js
// PROCESS 지면의 두 판. 내용은 각 케이스 스터디에서 옮긴 것입니다.
import audit from '../assets/suwon/audit.webp'
import ia from '../assets/suwon/ia.webp'
import system from '../assets/suwon/design-system.webp'
import main from '../assets/suwon/search.webp'
import test from '../assets/suwon/test-after.webp'
import hero from '../assets/golla/hero.webp'
import box1 from '../assets/golla/box1.webp'
import box2 from '../assets/golla/box2.webp'
import cats from '../assets/golla/cats.webp'
import salmon from '../assets/golla/salmon.webp'

const suwon = [
  {
    title: '문제 정의',
    deck: '누가 어디에서 불편한지부터 확인합니다.',
    body: "도서관 홈페이지를 직접 써 보니 '비치중'이라는 말만으로는 빌릴 수 있는지 바로 알기 어려웠습니다. 휴리스틱, KWCAG, 정부 가이드라인을 기준으로 막히는 지점을 화면에 표시했습니다.",
    facts: ['대출 상태를 알기 어려움', '반납예정일이 보이지 않음', '확인 뒤 예약으로 이어지지 않음'],
    src: audit,
    caption: '기존 도서 검색 화면 점검',
  },
  {
    title: '요구사항',
    deck: '해야 할 일과 하지 않을 일을 정리합니다.',
    body: '빌릴 수 있는지 판단할 수 없게 만드는 문제를 가장 먼저(P0) 골랐습니다. 실제 데이터가 필요한 일은 이번 범위에서 뺐습니다.',
    facts: ['포함: 상태 라벨, 반납예정일, 바로 예약', '보류: 상태와 소장 정보 불일치', '흐름: 검색 결과에서 3단계 예약'],
    src: ia,
    caption: '수원시 도서관 정보 구조(IA)',
  },
  {
    title: '디자인 시스템',
    deck: '색, 글자, 간격의 기준을 먼저 세웁니다.',
    body: 'KWCAG 2.2와 디지털 정부서비스 UI/UX 가이드라인을 바탕으로 기준을 하나로 정리했습니다.',
    facts: ['서체는 Pretendard', '모든 글자 16px 이상', '터치 영역 44 × 44px'],
    src: system,
    caption: '글자 크기와 굵기 기준표',
  },
  {
    title: '구현',
    deck: '디자인한 화면을 직접 코드로 옮깁니다.',
    body: 'React와 Vite로 검색부터 예약 완료까지 이어지는 화면을 만들었습니다. AI가 만든 초안은 직접 확인하고 고쳤습니다.',
    facts: ['6개 화면 이동 구현', '상태 글자색 대비 2.41:1 → 4.53:1', '반응형 웹, GitHub Pages 배포'],
    src: main,
    caption: '검색 결과 화면',
  },
  {
    title: '검증',
    deck: '써 보게 하고, 막히는 곳을 고칩니다.',
    body: "동료 4명이 와이어프레임으로 예약까지 마쳤습니다. 1명이 상태를 찾다 멈칫해서 표지 위에 상태를 한 번 더 붙였습니다.",
    facts: ['상태 확인 4/4', '반납예정일 확인 4/4', '도서 예약 4/4 (동료 테스트)'],
    src: test,
    caption: '테스트 뒤에 고친 화면',
  },
]

const golla = [
  {
    title: '문제 정의',
    deck: '누가 어디에서 불편한지부터 확인합니다.',
    body: '두 마리 입맛이 달라 매달 간식을 고르기가 어려웠습니다. 기존 쇼핑몰은 상품이 빽빽하고 구매 단계가 길어, 매달 반복하기에는 부담이라고 보았습니다.',
    facts: ['상품이 빽빽해서 고르기 어려움', '구매 단계가 많고 복잡함', '다묘라 한 가지로 맞추기 어려움 (가정)'],
    src: cats,
    caption: '간식 상자 앞의 고양이 두 마리',
  },
  {
    title: '요구사항',
    deck: '해야 할 일과 하지 않을 일을 정리합니다.',
    body: "핵심 행동을 '박스를 구성하고 정기배송 신청까지 완료하기'로 정했습니다. 고양이 수 선택을 없애고 도시락 1개를 8칸으로 단순하게 만들었습니다.",
    facts: ['홈 → 박스 만들기 → 장바구니 → 신청 → 완료', '로그인 없이 3칸만 입력', '요구사항 R-01~20 문서화'],
    src: box2,
    caption: '도시락 구성 예',
  },
  {
    title: '디자인 시스템',
    deck: '색, 글자, 간격의 기준을 먼저 세웁니다.',
    body: '초록은 바탕으로, 보라는 행동 하나에만 썼습니다. 오아시스마켓, Scrumbles, Bark의 화면을 살펴보고 기준을 정했습니다.',
    facts: ['서체는 Pretendard', '초록 #2F7D4F · 잉크 #17402A', '행동 버튼은 보라 #5B3FD0'],
    src: salmon,
    caption: '골라담냥 연어 간식 팩',
  },
  {
    title: '구현',
    deck: '디자인한 화면을 직접 코드로 옮깁니다.',
    body: '단계마다 결과를 승인한 뒤 다음으로 넘어가며 React로 만들었습니다. +를 누르면 간식 사진이 곡선으로 날아가 빈 칸에 들어갑니다.',
    facts: ['인터랙션 41개 구현', '30,000원 이상 무료배송 진행바', 'React · Vite · GitHub Pages'],
    src: box1,
    caption: '간식을 담는 고양이 귀 도시락',
  },
  {
    title: '검증',
    deck: '써 보게 하고, 막히는 곳을 고칩니다.',
    body: '우선순위 상·중 테스트 케이스 29개를 동료 1명이 실제 기기에서 안내 없이 해 봤고, 핵심 흐름이 끝까지 이어지는 것을 확인했습니다.',
    facts: ['PC와 휴대폰에서 신청 완료 확인', '상·중 테스트 케이스 29개', '남은 것: 고양이 보호자 테스트'],
    src: hero,
    caption: '고양이와 간식 도시락',
  },
]

export const editions = {
  'suwon-library': { name: '수원시 도서관', steps: suwon },
  'golla-damnyang': { name: '골라담냥', steps: golla },
}
~~~~

## `src/data/projects.js`

~~~~js
// 프로젝트 정보는 cases/ 폴더에서 관리합니다. 배열 순서가 노출 순서입니다(첫 번째가 톱기사).
import gollaDamnyang from './cases/gollaDamnyang.js'
import suwonLibrary from './cases/suwonLibrary.js'

export const projects = [suwonLibrary, gollaDamnyang]
~~~~

## `src/data/site.js`

~~~~js
// 이메일·주소는 예시 값입니다. 실제 값으로 바꿔 주세요. (example.com은 아무도 받지 않는 연습용 주소)
export const site = {
  name: "STELLA's PORTFOLIO",
  person: '스텔라',
  place: 'STELLA STUDIO',
  email: 'stella@example.com',
  address: 'stella.example.com',
  resumeUrl: '', // 예: public/resume.pdf 를 넣고 `${import.meta.env.BASE_URL}resume.pdf`
  portfolioPdf: `${import.meta.env.BASE_URL}stella-portfolio.pdf`, // public/ 폴더에 같은 이름으로 넣으면 바뀝니다
  githubUrl: 'https://example.com/stella/github',
  figmaUrl: 'https://example.com/stella/figma',
}

export const showImages = true

export const navItems = [
  { label: 'Work', ko: '작업', href: '#work' },
  { label: 'Process', ko: '과정', href: '#process' },
  { label: 'About', ko: '소개', href: '#about' },
  { label: 'Contact', ko: '연락', href: '#contact' },
]
~~~~

## `src/data/cases/gollaDamnyang.js`

~~~~js
// 출처: 피그마 '디자인예시04-CASE02' 페이지. 비어 있던 [입력] 칸은 옮기지 않았습니다.
import hero from '../../assets/golla/hero.webp'
import screenBox from '../../assets/golla/screen-box.webp'
import screenCart from '../../assets/golla/screen-cart.webp'

const h = (text) => ({ kind: 'h', text })
const p = (text) => ({ kind: 'p', text })
const list = (...items) => ({ kind: 'list', items })
const table = (head, ...rows) => ({ kind: 'table', head, rows })
const image = (label, src, alt, shape) => ({ kind: 'image', label, src, alt, shape })

export default {
  cover: { src: hero, alt: '골라담냥 대표 이미지: 고양이와 간식 도시락' },
  id: 'golla-damnyang',
  title: '골라담냥',
  type: '고양이 수제간식 정기배송 · 가상 브랜드',
  period: '2026. 11.12 – 17 (6일)',
  role: '1인 · 기획 · 디자인 시스템 · 바이브코딩',
  tools: 'Figma · Claude · Antigravity · React · Vite',
  summary: '고양이 집사도, 맛과 개수를 직접 골라 신청까지 끊김 없이 할 수 있게',
  result: '상·중 테스트 케이스 29개로, 핵심 흐름이 끝까지 이어지는 것을 확인',
  highlight: { swap: ['회원가입', '입력 3칸'], figure: '8칸', caption: '도시락 8칸을 채우고, 로그인 없이 신청' },
  brief: {
    problem: '두 마리 입맛이 달라, 매달 간식 고르기가 어려웠습니다',
    solution: '8칸 도시락에 담고, 로그인 없이 3칸만 적어 신청',
    outcome: '상·중 테스트 케이스 29개로, 핵심 흐름이 끝까지 이어지는 것을 확인',
  },
  screens: [
    h('고르고, 담고, 신청까지 끊기지 않게'),
    image('박스 만들기 · 고를 때마다 칸이 채워집니다', screenBox, '간식을 고르면 내 박스 8칸이 채워지고 합계가 바로 보이는 화면'),
    image('장바구니 · 정기배송 신청 전', screenCart, '담은 박스의 구성과 매달 결제 금액을 확인하는 장바구니 화면'),
  ],
  problem: [
    h('입맛은 두 가지, 고민은 매달 반복됐습니다'),
    p('기존 쇼핑몰은 상품이 빽빽하고 구매 단계가 깁니다.'),
    table(
      ['번호', '구분', '문제', '설명'],
      ['01', '문서 근거', '고르기 어렵다', '맛과 개수를 정하기 전에 지칩니다.'],
      ['02', '문서 근거', '구매 단계가 복잡하다', '회원가입·배송지 입력이 반복됩니다.'],
      ['03', '문서 근거', '매달 사러 가기 번거롭다', '번거롭지 않은 정기배송이 필요합니다.'],
      ['04', '가정', '한 가지로 맞추기 어렵다', '다른 한 마리는 안 먹습니다.'],
    ),
  ],
  solution: [
    h('고르기가 쉬우면 신청까지 간다'),
    p('IF 간식 카드의 +를 누르면 사진이 도시락 칸으로 날아가 채워지게 하면 THEN 방문자는 8칸을 채워 담고, 정기배송 신청 완료까지 이동한다'),
    p('성공 기준: 안내 없이 신청 완료까지 간다'),
    h('신청으로 이어지도록 세 가지를 만들었습니다'),
    list(
      '간식 담기: +를 누르면 사진이 곡선으로 날아가 빈 칸에 들어갑니다.',
      '장바구니: 8칸이 차면 도시락이 튀고 반짝이가 터집니다. 그전에는 버튼이 비활성입니다.',
      '실시간 합계: 금액이 굴러가고, 30,000원 무료배송 진행바가 차오릅니다.',
    ),
  ],
  wrapup: [
    h('끝까지 이어지는지 확인하고, 빈틈도 적었습니다'),
    p('테스트 케이스 38개 중 우선순위 상·중 29개를 동료 1명이 실제 기기에서 안내 없이 해 봤습니다.'),
    table(
      ['가설', '측정', '판정'],
      ['핵심 흐름이 끊기지 않는다', 'PC · 휴대폰 테스트', '확인됨'],
      ['방문자가 신청 완료까지 간다', '동료 1명 관찰', '확인됨'],
      ['터치 기기에서도 같은 흐름', '실제 기기 테스트', '일부확인'],
    ),
    h('AI가 코드를 쓰기 전에, 규칙부터 정했습니다'),
    list(
      'AI가 낸 것: 임시값(배송비 3,000원), 인터랙션 수치, 완료 팝업 구성',
      '제가 정한 것: 페이지 흐름, 박스 8칸과 5% 할인, 30,000원 이상 무료배송, 로그인 없이 입력 3칸',
    ),
    h('AI 결과물을 그대로 두지 않았습니다'),
    list(
      '열리지 않는 아이콘: SVG 파일이 사실 JPEG여서 선 아이콘으로 교체',
      '과한 선택 연출: 다른 카드가 작아지는 정도를 0.8배에서 0.96배로 완화',
    ),
    h('회고: Keep · Problem · Try'),
    list(
      'Keep: 코드를 쓰기 전에 규칙부터 정하고, AI 결과물은 직접 확인해 고쳤습니다.',
      'Problem: 테스트한 사람이 동료 1명뿐이고, 터치 기기의 흐름은 일부만 확인했습니다.',
      'Try: 여러 명에게 테스트를 맡기고, 터치 기기에서 신청 완료까지 다시 확인하겠습니다.',
    ),
  ],
  links: { site: 'https://iamsossem.github.io/my-shop/', figma: '', github: 'https://github.com/iamsossem/my-shop' },
}
~~~~

## `src/data/cases/suwonLibrary.js`

~~~~js
// 출처: 피그마 '디자인예시01-CASE01' 페이지 (문구는 원문 그대로)
// 블록 종류: h(소제목) · p(문단) · list · table · image
import cover from '../../assets/suwon/cover.webp'
import audit from '../../assets/suwon/audit.webp'
import testBefore from '../../assets/suwon/test-before.webp'
import testAfter from '../../assets/suwon/test-after.webp'
import search from '../../assets/suwon/search.webp'
import step1 from '../../assets/suwon/step1.webp'
import step2 from '../../assets/suwon/step2.webp'
import step3 from '../../assets/suwon/step3.webp'

const h = (text) => ({ kind: 'h', text })
const p = (text) => ({ kind: 'p', text })
const list = (...items) => ({ kind: 'list', items })
const table = (head, ...rows) => ({ kind: 'table', head, rows })
const image = (label, src, alt, shape) => ({ kind: 'image', label, src, alt, shape })

export default {
  cover: { src: cover, alt: '수원시 도서관 데스크톱 메인 화면' },
  id: 'suwon-library',
  title: '수원시 도서관',
  type: 'UI/UX 개선 · 반응형 웹',
  period: '2026.12',
  role: '1인 · 기획 · 디자인 시스템 · 바이브코딩',
  tools: 'Figma · Claude · Vibe Coding · After Effects · Premiere Pro',
  summary: '헛걸음하지 않도록, 대출 상태를 한눈에',
  result: '와이어프레임 테스트에서 동료 4명 모두 예약까지 마쳤습니다.',
  highlight: { swap: ['비치중', '대출가능'], caption: '도서관 말을 이용자의 말로 바꿨습니다', note: '와이어프레임 테스트 · 동료 4명 예약 4/4 완료' },
  brief: {
    problem: "'비치중' 같은 말과 아이콘만으로는 빌릴 수 있는지 알기 어렵습니다.",
    solution: '상태를 쉬운 말로 적고, 반납예정일과 예약 버튼을 함께 보여줍니다.',
    outcome: '와이어프레임 테스트에서 동료 4명 모두 예약까지 마쳤습니다.',
  },
  screens: [
    h('빌릴 수 있는지, 첫눈에 보이게 했습니다'),
    image('검색 결과 화면', search, '검색 결과 화면: 책마다 대출 가능 여부와 예약 버튼 표시', 'phone'),
    list(
      '① 상태 라벨: 표지 위에 글자로 표시',
      '② 상태 한 줄: 대출 중이면 반납예정일까지',
      '③ 행동 버튼: 상태를 본 자리에서 바로 예약',
    ),
    h('본 자리에서, 세 단계면 예약이 끝납니다'),
    image('STEP 01 수령 도서관 선택', step1, '예약 1단계: 가까운 도서관 선택', 'phone'),
    p('거리, 운영 상태, 잔여 권수를 비교합니다.'),
    image('STEP 02 예약 정보 확인', step2, '예약 2단계: 장소, 수령 기한, 주의사항 확인', 'phone'),
    p('수령 장소와 기한, 주의사항을 확인합니다.'),
    image('STEP 03 예약 완료', step3, '예약 3단계: 예약 완료와 알림 설정', 'phone'),
    p('수령 장소와 시간을 알려줍니다.'),
  ],
  problem: [
    h("'비치중', 지금 빌릴 수 있다는 뜻일까요?"),
    {
      ...image('현재 화면 점검 캡처', audit, '번호 1·2·3으로 막힌 지점을 표시한 기존 도서 검색 화면'),
      // 캡처에서 왼쪽 휴대폰 부분만 쓰고, 번호 위치(x, y: %)와 문제 문구는 화면 위에 따로 그립니다.
      marks: [
        { x: 41.3, y: 36.9, text: '대출 상태를 알기 어려움' },
        { x: 41.3, y: 52.4, text: '반납예정일이 보이지 않음' },
        { x: 82.6, y: 67.7, text: '예약으로 이어지지 않음' },
      ],
    },
    h('68세 이용자의 눈으로 다시 걸어 봤습니다'),
    p('박영수 · 68세 · 노안 — “가기 전에, 빌릴 수 있는지 확실히 알고 싶어요.”'),
    p('공개 자료와 점검 결과를 바탕으로 만든 가상 인물입니다.'),
    table(
      ['단계', '생각', '행동', '기회'],
      ['도서 검색', '“읽고 싶은 책이 있네”', '책 제목을 검색', '검색창을 첫 화면에 배치'],
      ['결과 확인', '“빌릴 수 있다는 건가?”', '원형 아이콘을 봄', '글자 라벨 + 테두리'],
      ['용어 파악', '“비치중이 무슨 뜻이지?”', "'비치중'을 읽음", '쉬운 말로 바꾸기'],
      ['방문 결정', '“가면 빌릴 수 있겠지”', '가능하다고 판단', '반납예정일 표시'],
      ['도서관 방문', '“책이 없잖아…”', '서가에서 책을 찾음', '방문 전 예약 연결'],
    ),
  ],
  solution: [
    h('상태가 읽히면 헛걸음이 줄 거라 보았습니다'),
    p('IF 대출 상태를 쉬운 말과 반납예정일로 보여주고, 바로 예약하게 이어주면 THEN 이용자는 방문 전에 빌릴 수 있는지 판단하고 다음 행동까지 마칠 것이다.'),
    h('고민한 지점과 제가 고른 답'),
    list(
      "대출 상태: '대출불가'만 → 반납예정일까지 한 줄로. 언제 갈 수 있는지 남지 않게 했습니다.",
      '예약 버튼: 도서 상세 화면 → 검색 결과 카드로. 대신 한 화면에 보이는 책이 줄었습니다.',
    ),
    h('“어디서 봐요?” 한마디에 화면을 고쳤습니다'),
    p('멈칫한 지점: “빌릴 수 있는지는 어디서 봐요?”'),
    image('테스트 후 개선 전', testBefore, '개선 전 와이어프레임: 대출 상태가 표지 아래에만 있음', 'narrow'),
    image('테스트 후 개선 후', testAfter, '개선 후 와이어프레임: 표지 위에 대출 상태를 한 번 더 표시', 'narrow'),
  ],
  wrapup: [
    h('4명 모두 예약 성공, 다음은 실제 이용자입니다'),
    p('동료 4명 · 와이어프레임 기준'),
    table(
      ['과업', '확인한 것', '성공'],
      ['상태 확인', '빌릴 수 있는 책인지 확인', '4/4'],
      ['반납예정일 확인', '대출 중인 책의 날짜 확인', '4/4'],
      ['도서 예약', '예약 완료까지 진행', '4/4'],
    ),
    h('AI와 만들고, 판단은 제가 했습니다'),
    list(
      'AI에게 맡긴 것: 기준 문서를 주고 React 화면과 컴포넌트 초안 만들기',
      '제가 고친 것: 상태 글자의 밝은 주황(#FF8700, 대비 2.41:1)을 진한 주황(#B56000, 4.53:1)으로 바꿨습니다.',
    ),
    h('회고: Keep · Problem · Try'),
    list(
      'Keep: 테스트에서 멈칫한 지점을 그냥 넘기지 않고 화면을 고쳤습니다.',
      'Problem: 개선 전 화면은 테스트하지 않아, 얼마나 나아졌는지 비교하지 못했습니다.',
      'Try: 개선 전 화면을 먼저 테스트해 비교 기준을 만들고, 실제 이용자에게 확인하겠습니다.',
    ),
  ],
  links: { site: 'https://iamsossem.github.io/figma-practice/', figma: '', github: 'https://github.com/iamsossem/figma-practice' },
}
~~~~

## `src/styles/main.css`

~~~~css
/* 데스크톱 기본 → 태블릿(769~1199px) → 모바일(768px 이하) 순서로 덮어씁니다. */
:root {
  --paper: #D9D0C4;
  --card: #EDE8DE;
  --ink: #29251F;
  --sepia: #554B40;
  --rule: #8A8275;
  --press: #924A24;
  --tint: rgb(41 37 31 / 0.08);
  --shadow: 0 4px 16px -2px rgb(90 66 40 / 0.22);
  --serif-en: 'Instrument Serif', 'Noto Serif KR', serif;
  --serif: 'Playfair Display', 'Noto Serif KR', serif;
  --mono: 'Courier Prime', 'Noto Serif KR', monospace;
  --page: 1186px;
  --gutter: 120px;
  --gap: 24px;
  --section: 120px;
}
:root[data-theme='night'] { --paper: #24211C; --card: #2E2A24; --ink: #DDD4C7; --sepia: #BBB1A2; --rule: #6E675C; --tint: rgb(221 212 199 / 0.1); --shadow: 0 4px 16px -2px rgb(0 0 0 / 0.5); }
* { box-sizing: border-box; }
body { margin: 0; background: var(--paper); color: var(--ink); font-family: var(--serif); font-size: 16px; line-height: 1.75; word-break: keep-all; overflow-wrap: anywhere; }
h1, h2, h3, h4, p, figure, blockquote, ul, ol, dl { margin: 0; }
a { color: inherit; }
a:hover { text-underline-offset: 4px; }
:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
.label { font-family: var(--mono); font-size: 13px; line-height: 1.5; color: var(--sepia); }

section { scroll-margin-top: 72px; }
.tag { padding: 2px 8px; background: var(--ink); color: var(--paper); font-family: var(--mono); font-size: 12px; line-height: 1.5; }
.placeholder { display: grid; place-items: center; min-height: 160px; padding: 16px; border: 1px solid var(--rule); background: var(--tint); color: var(--ink); font-family: var(--mono); font-size: 13px; text-align: center; }
dl { display: grid; grid-template-columns: 160px 1fr; gap: 4px 16px; padding: 16px 0; border-top: 1px solid var(--rule); border-bottom: 1px solid var(--rule); }
dt { font-size: 13px; color: var(--sepia); line-height: 1.9; }
dd { margin: 0; }
.media img { display: block; max-width: 100%; height: auto; margin: 0 auto; border: 1px solid var(--rule); }
.media figcaption { padding-top: 8px; text-align: center; }
table { width: 100%; border-collapse: collapse; border-top: 2px solid var(--ink); font-size: 14px; line-height: 1.6; }
th, td { padding: 8px 12px; border-bottom: 1px solid var(--rule); text-align: left; vertical-align: top; overflow-wrap: break-word; }
th + th, td + td { border-left: 1px solid var(--rule); }


/* 인터랙션 (전환 0.3~0.6초) */
.menu:focus { outline: none; }
@keyframes from-below { from { transform: translateY(100%); } }
@keyframes from-right { from { transform: translateX(40px); opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  /* 버튼 채움은 화면이 움직이지 않는 색 변화라서 남겨 둡니다. */
  *:not(.btn-icon i, .sheet.on *, .front *, .audit b, .journey b), *::before, *::after { animation: none !important; }
  *:not(.btn-fill, .square, .sheet-photo img, .press-tabs button, .front *, .card > .frame, .card .cover, .story *), *::before, *::after { transition: none !important; }
}
@media (max-width: 1199px) { :root { --gutter: 48px; --section: 96px; } }
@media (max-width: 768px) {
  :root { --gutter: 20px; --section: 72px; }
  table { min-width: 560px; }
  dl { grid-template-columns: 1fr; gap: 0; }
  dd { margin-bottom: 8px; }
}

/* 상세: 1면 톱기사 구성 */

/* 상세: 디자인 시스템에 맞춘 값 (제목 96 > 헤드라인 40 > 소제목 28 > 본문 > 라벨) */
.bar { position: sticky; top: 0; z-index: 2; display: flex; justify-content: space-between; align-items: center; gap: 16px; min-height: 64px; padding: 8px max(20px, calc((100% - 1200px) / 2)); background: var(--paper); border-bottom: 1px solid var(--rule); }
.progress { position: absolute; left: 0; bottom: -2px; width: 100%; height: 3px; background: var(--ink); transform-origin: left; transform: scaleX(var(--progress, 0)); }
tbody tr { transition: background-color 0.3s; }
tbody tr:hover { background: var(--tint); }

/* 상세 인터랙션 */

@media (max-width: 768px) {
  .bar { padding-inline: 20px; }
}
@media (max-width: 768px) { .brief { padding: 0; } .brief > div { padding: 16px; } }

/* ───── 지면 공통 ───── */
.header { position: sticky; top: 0; z-index: 5; display: flex; justify-content: space-between; align-items: center; min-height: 64px; padding: 8px max(var(--gutter), calc((100% - var(--page)) / 2)); background: var(--paper); border-bottom: 3px double var(--ink); }
.edition { display: inline-block; text-decoration: none; }
.header-side { display: flex; align-items: center; gap: 16px; }
.person { font-family: var(--mono); font-size: 14px; font-weight: 700; }
.square { display: inline-grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 3px double var(--ink); border-radius: 2px; background: transparent; box-shadow: var(--shadow); color: var(--ink); font: 20px/1 var(--mono); cursor: pointer; }
.square { background: linear-gradient(var(--ink), var(--ink)) no-repeat left / 0% 100%; transition: background-size 0.45s cubic-bezier(0.65, 0, 0.35, 1), color 0.2s 0.15s; }
.square:hover:not(:disabled), .square:focus-visible:not(:disabled) { background-size: 100% 100%; color: var(--paper); }
.square:disabled { opacity: 0.35; box-shadow: none; cursor: default; }
.burger, .burger::before, .burger::after { display: block; width: 16px; height: 2px; background: currentColor; }
.burger { position: relative; }
.burger::before, .burger::after { content: ''; position: absolute; left: 0; transition: width 0.25s; }
.burger::before { top: -5px; }
.burger::after { top: 5px; }
.menu-button:hover .burger::before { width: 10px; }
.menu-button:hover .burger::after { width: 12px; }

.btn { position: relative; display: inline-flex; align-items: stretch; align-self: flex-start; min-height: 44px; padding: 0; isolation: isolate; border: 3px double var(--ink); border-radius: 2px; background: transparent; box-shadow: var(--shadow); color: var(--ink); font-family: var(--mono); font-size: 13px; text-decoration: none; cursor: pointer; }
.btn-fill { position: absolute; inset: 0; display: flex; align-items: stretch; background: var(--ink); color: var(--paper); clip-path: inset(0 100% 0 0); transition: clip-path 0.45s cubic-bezier(0.65, 0, 0.35, 1); pointer-events: none; }
.btn-fill .btn-text { flex: 1; }
.btn.primary { background: var(--ink); color: var(--paper); }
.btn.primary .btn-fill { background: var(--press); color: #F1ECE2; }
.btn:hover .btn-fill, .btn:focus-visible .btn-fill { clip-path: inset(0); }
.btn-text { display: flex; align-items: center; padding: 0 16px; }
.btn-icon { position: relative; display: grid; place-items: center; width: 38px; overflow: hidden; border-left: 1px solid currentColor; }
.btn-icon i { grid-area: 1 / 1; font-style: normal; transition: translate 0.25s cubic-bezier(0.65, 0, 0.35, 1); }
.btn-icon i + i { translate: -38px 0; }
.btn:hover .btn-icon i { translate: 38px 0; }
.btn:hover .btn-icon i + i { translate: 0; }
/* 모든 버튼의 화살표: 버튼이 다 채워진 뒤(0.45s) 한 번 커졌다가 돌아옵니다. */
.btn:hover .btn-icon i, .btn:focus-visible .btn-icon i { animation: arrow-pop 0.4s ease-in-out 0.45s; }
@keyframes arrow-pop { 50% { scale: 1.6; } }
.row { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }

main { max-width: calc(var(--page) + var(--gutter) * 2); margin: 0 auto; padding: 0 var(--gutter); }
main > section { padding: var(--section) 0 0; }
.leader { flex: 1; min-width: 24px; border-bottom: 1px dashed var(--rule); }
.section-title { display: flex; align-items: baseline; gap: 16px; margin-bottom: 40px; padding-bottom: 8px; border-bottom: 1px solid var(--rule); }
.section-title h2 { font-family: var(--serif-en); font-size: 112px; font-weight: 400; line-height: 1; text-transform: uppercase; }
.folio { display: flex; justify-content: space-between; margin: 0; padding: 16px 0; border-top: 1px solid var(--rule); font-family: var(--mono); font-size: 14px; }
main > section > .folio { margin-top: 64px; }

/* 1면 */
main > section.front { display: flex; flex-direction: column; min-height: calc(100svh - 64px); padding-top: 8px; }
.masthead { margin: 0; padding: 12px 0 28px; background: var(--ink); color: var(--paper); text-align: center; font-family: var(--serif-en); font-size: min(160px, 12.2vw); font-weight: 400; line-height: 1; white-space: nowrap; }
.masthead br { display: none; }
.dateline { display: flex; justify-content: center; margin: 8px 0 0; padding: 4px 0; border-top: 1px solid var(--rule); border-bottom: 1px solid var(--rule); color: var(--ink); font-size: 14px; }
.lead { display: flex; flex-direction: column; align-items: flex-start; gap: 24px; padding: 32px 0; }
.headline { font-family: var(--serif-en), var(--serif); font-size: clamp(30px, 4.6vw, 64px); line-height: 1.25; letter-spacing: -0.02em; }
.role { font-size: 18px; }
.barcode { align-self: flex-end; margin-top: auto; font: 11px/1.6 var(--mono); }
.barcode span { display: block; width: 112px; height: 72px; background: repeating-linear-gradient(90deg, var(--ink) 0 2px, transparent 2px 4px, var(--ink) 4px 5px, transparent 5px 9px, var(--ink) 9px 13px, transparent 13px 15px); }
.barcode p { margin: 4px 0 8px; }

/* 작업 */
.cards { display: grid; grid-template-columns: repeat(12, 1fr); column-gap: var(--gap); }
.card { position: relative; display: flex; flex-direction: column; gap: 16px; }
.card-link { color: inherit; text-decoration: none; }
.card-link::after { content: ''; position: absolute; inset: 0; z-index: 1; }
.card-link:focus-visible { outline: none; }
.card-link:focus-visible::after { outline: 2px solid var(--press); outline-offset: 4px; }
.card .btn { z-index: 2; }
.card:first-child { grid-column: span 7; padding-right: var(--gap); border-right: 1px solid var(--rule); }
.card:nth-child(2) { grid-column: span 5; }
.card h3 { font-size: 40px; line-height: 1.25; letter-spacing: -0.02em; }
.card .deck { font-family: var(--serif-en), var(--serif); font-size: 24px; line-height: 1.45; color: var(--sepia); }
.frame { position: relative; display: block; aspect-ratio: 16 / 10; margin-top: auto; overflow: hidden; border: 3px solid var(--ink); }
.cover { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top; filter: grayscale(1) sepia(0.25); transition: filter 0.4s, transform 0.6s; }
.card:hover .cover, .card:focus-within .cover { filter: none; transform: scale(1.08); }
/* 대표 이미지: 마우스를 따라 기울고, 그림자가 밀려 나옵니다. */
.card > .frame { transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); transition: transform 0.15s ease-out, box-shadow 0.25s, opacity 0.7s; }
.card > .frame.tilt { box-shadow: 16px 16px 0 var(--press); }
.frame::after { content: ''; position: absolute; inset: 0; background: var(--sepia); transform-origin: right; transform: scaleX(0); }
.meta { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 12px; margin: 0; }

.archive { min-width: 0; margin-top: 64px; padding-top: 16px; border-top: 1px solid var(--rule); }
.archive > h3 { margin-bottom: 16px; }
.archive h4 { font-size: 22px; line-height: 1.4; }
.archive .btn { margin-top: auto; align-self: flex-end; }

/* 과정 */

/* 인쇄 효과 */
.section-title h2, .section-title .leader { transition: clip-path 0.6s ease-out; }
.section-title.unprinted h2, .section-title.unprinted .leader { clip-path: inset(0 100% 0 0); }
.section-title.printed h2, .section-title.printed .leader { clip-path: inset(-10% -10% -10% 0); }
.section-title.printed .leader { transition-delay: 0.3s; }
.card > * { transition: opacity 0.7s; }
.card.unprinted > * { opacity: 0.15; }
.card.printed > * { opacity: 1; }
.card.unprinted .frame::after { transform: scaleX(1); }
.card.printed .frame::after { transform: scaleX(0); transition: transform 0.8s 0.15s cubic-bezier(0.65, 0, 0.35, 1); }
.card.printed .btn { opacity: 1; }

/* 소개 */
.profile { display: grid; grid-template-columns: 4fr 8fr; gap: var(--gap); }
.profile > div:first-child .label { margin-bottom: 12px; }
.portrait { display: grid; place-items: center; aspect-ratio: 4 / 5; max-width: 320px; border: 3px solid var(--ink); background: var(--sepia); color: var(--paper); font: italic 240px/1 var(--serif-en); }
.profile figcaption { padding-top: 8px; }
.foreword { font-size: 20px; line-height: 2; text-align: justify; }
.w { transition: opacity 0.3s; }
.w.faint { opacity: 0.22; }
.secret { display: inline; margin: 0; padding: 0 4px; border: 0; background: var(--ink); color: transparent; font: inherit; cursor: pointer; transition: background-color 0.3s, color 0.3s; }
.secret:hover, .secret:focus-visible, .secret.open { background: var(--tint); color: var(--ink); }
.note { margin-top: 12px; font-style: italic; }
.profile blockquote { margin: 40px 0 32px; font-family: var(--serif-en), var(--serif); font-size: clamp(32px, 4.4vw, 60px); font-style: italic; line-height: 1.3; letter-spacing: -0.02em; }
.profile .row { justify-content: flex-start; }
.infobox { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 64px; border: 3px double var(--ink); }
.infobox > div { padding: 24px; }
.infobox > div + div { border-left: 1px solid var(--rule); }
.infobox h3 { margin-bottom: 8px; font-size: 22px; }

/* 연락 */
.notice { display: flex; flex-direction: column; align-items: center; gap: 16px; max-width: 720px; margin: 0 auto; padding: 48px 32px; border: 3px double var(--ink); background: var(--card); box-shadow: var(--shadow); text-align: center; }
.notice > p:first-child { font-family: var(--serif-en), var(--serif); font-size: 32px; }
.notice dl { grid-template-columns: 80px auto; margin: 0; text-align: left; }
.notice dd { font-family: var(--mono); }
footer { display: flex; flex-wrap: wrap; align-items: center; gap: 24px; margin-top: var(--section); padding: 16px 0 40px; border-top: 3px double var(--ink); font-family: var(--mono); font-size: 14px; }
footer a { display: inline-flex; align-items: center; min-height: 44px; }
footer a:last-child { margin-left: auto; }

/* 목차 별지 */
.menu-layer { position: fixed; inset: 0; z-index: 10; display: flex; justify-content: flex-end; align-items: flex-start; padding: 24px; overflow: auto; background: rgb(20 18 15 / 0.4); }
.menu { width: min(480px, 100%); padding: 24px; border: 1px solid var(--rule); background: var(--card); box-shadow: 0 24px 64px -16px rgb(0 0 0 / 0.45); animation: from-right 0.35s ease-out; }
.menu-top { display: flex; align-items: center; gap: 8px; }
.menu-top .label { margin-right: auto; }
.menu-title { margin-top: 8px; font: 72px/1.1 var(--serif-en); }
.menu-sub { padding-bottom: 8px; border-bottom: 3px double var(--ink); }
.menu ol { margin: 24px 0; padding: 0; list-style: none; }
.menu li { border-bottom: 1px solid var(--rule); }
.menu li a { display: flex; align-items: baseline; gap: 12px; padding: 12px 0; text-decoration: none; }
.menu-name { font: 32px/1.2 var(--serif-en); text-transform: uppercase; transition: translate 0.25s; }
.menu li a:hover .menu-name { translate: 8px 0; font-style: italic; }
.menu-links { display: flex; flex-direction: column; align-items: flex-end; }
.menu-links a { display: inline-flex; align-items: center; min-height: 36px; text-decoration: none; }
.menu-links a:hover { text-decoration: underline; }

/* 상세: 새 체계에 맞춤 */

/* 첫 방문 인트로 */
.intro { position: fixed; inset: 0; z-index: 30; display: flex; flex-direction: column; align-items: center; background: var(--press); color: #E6DDD0; cursor: pointer; animation: lift 0.6s 1.5s cubic-bezier(0.76, 0, 0.24, 1) forwards; }
.intro-note { margin: 0; padding: 20px; font: 13px var(--mono); }
.intro-title { margin: auto; padding: 0 16px; font: min(160px, 12.2vw)/1.1 var(--serif-en); text-align: center; animation: press 0.9s cubic-bezier(0.22, 1, 0.36, 1) both; }
.intro-bar { width: 100%; height: 6px; background: #E6DDD0; transform-origin: left; animation: fill 1.4s ease-in-out both; }
@keyframes lift { to { transform: translateY(-100%); } }
@keyframes press { from { opacity: 0; letter-spacing: 0.12em; } }
@keyframes fill { from { transform: scaleX(0); } }

@media (max-width: 1199px) { .section-title h2 { font-size: 88px; } }
@media (max-width: 768px) {
  .section-title { gap: 8px; margin-bottom: 32px; }
  .section-title h2 { font-size: 56px; }
  .masthead { font-size: 15.5vw; padding-bottom: 16px; }
  .masthead br { display: inline; }
  .intro-title { font-size: 15vw; }
  .role { font-size: 16px; }
  .cards { grid-template-columns: 1fr; row-gap: 48px; }
  .card:first-child { grid-column: auto; padding: 0 0 48px; border-right: 0; border-bottom: 1px solid var(--rule); }
  .card:nth-child(2) { grid-column: auto; }
  .card h3 { font-size: 30px; }
  .cover { filter: none; }
  .profile, .infobox { grid-template-columns: minmax(0, 1fr); }
  .portrait { max-width: 240px; font-size: 180px; }
  .foreword { font-size: 17px; text-align: left; }
  .infobox > div + div { border-left: 0; border-top: 1px solid var(--rule); }
  .notice { padding: 32px 16px; }
  .notice > p:first-child { font-size: 24px; }
  .notice dl { grid-template-columns: 64px auto; gap: 4px 12px; }
  footer a:last-child { margin-left: 0; }
  .menu-layer { padding: 12px; }
  .menu-title { font-size: 56px; }
}

/* ───── 메인 글자 계층 ─────
   1 제호 · 2 지면 제목 · 3 헤드라인 · 4 기사 제목 · 5 소제목 · 6 부제 · 7 본문 · 8 라벨
   크기와 굵기는 여기 한 곳에서만 고칩니다. */
:root {
  --t-display: min(160px, 12.2vw);
  --t-section: 112px;
  --t-headline: clamp(34px, 5.2vw, 76px);
  --t-title: clamp(32px, 3.6vw, 48px);
  --t-subtitle: 24px;
  --t-deck: 20px;
  --t-body: 17px;
  --t-label: 13px;
  /* Instrument Serif는 굵기가 하나뿐이라 외곽선으로 획을 두껍게 합니다. */
  --stroke: 0.018em currentColor;
}
body { font-size: var(--t-body); }
.masthead, .intro-title, .section-title h2, .menu-title, .menu-name { -webkit-text-stroke: var(--stroke); }
.masthead { font-size: var(--t-display); }
.section-title h2 { font-size: var(--t-section); }
.headline { font-family: var(--serif); font-size: var(--t-headline); font-weight: 900; line-height: 1.22; letter-spacing: -0.035em; }
.headline em { font-style: normal; }
.card h3, .profile blockquote { font-family: var(--serif); font-size: var(--t-title); font-weight: 900; line-height: 1.25; letter-spacing: -0.03em; }
.profile blockquote { font-style: normal; }
.archive h4, .infobox h3, .notice > p:first-child { font-family: var(--serif); font-size: var(--t-subtitle); font-weight: 700; line-height: 1.4; letter-spacing: -0.02em; }
.card .deck { font-family: var(--serif); font-size: var(--t-deck); font-weight: 600; line-height: 1.55; }
.role { font-size: var(--t-deck); font-weight: 700; }
.label, .tag { font-size: var(--t-label); }
@media (max-width: 1199px) { :root { --t-section: 88px; } }
@media (max-width: 768px) {
  :root { --t-display: 15.5vw; --t-section: 56px; --t-subtitle: 21px; --t-deck: 18px; --t-body: 16px; }
  .intro-title { font-size: 15vw; }
}

/* ARCHIVE: 화살표 없이 지면에 모두 펼칩니다. */
.archive ul { display: grid; grid-template-columns: repeat(3, 1fr); row-gap: 32px; margin: 0; padding: 0; list-style: none; }
.archive li { display: flex; flex-direction: column; gap: 12px; padding: 0 20px 8px; border-right: 1px solid var(--rule); }
.archive li:nth-child(3n + 1) { padding-left: 0; }
.archive li:nth-child(3n) { padding-right: 0; border-right: 0; }

/* PROCESS: 신문 지면. 화면에 고정하고 스크롤에 맞춰 한 면씩 넘깁니다. */
body { overflow-x: clip; }
main > section#process {
  --news: color-mix(in srgb, var(--paper) 88%, var(--sepia));
  margin-top: var(--section); margin-inline: calc(50% - 50vw); padding: 48px calc(50vw - 50%) 24px;
  border-block: 6px double var(--ink);
  background-color: var(--news);
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .27 0 0 0 0 .18 0 0 0 .22 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"),
    repeating-linear-gradient(90deg, transparent 0 239px, color-mix(in srgb, var(--rule) 22%, transparent) 239px 240px);
}
.press { height: calc(100svh - 64px + 10 * 55svh); }
.sheet-ed { display: none; margin: 0; }
.press-stage { position: sticky; top: 64px; display: flex; flex-direction: column; height: calc(100svh - 64px); padding: 16px 0; }
.press-head { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px; padding: 6px 0; border-block: 1px solid var(--ink); }
.press-head p { margin: 0; }
.press-editions { display: flex; border: 3px double var(--ink); }
.press-editions button { min-height: 40px; padding: 0 20px; border: 0; background: transparent; color: var(--ink); font: 700 15px var(--serif); cursor: pointer; }
.press-editions button + button { border-left: 1px solid var(--ink); }
.press-editions button[aria-pressed='true'] { background: var(--ink); color: var(--paper); }
.press-stage:focus { outline: none; }
.press-tabs { display: grid; grid-template-columns: repeat(5, 1fr); margin: 0; padding: 0; border-bottom: 3px double var(--ink); list-style: none; }
.press-tabs li + li { border-left: 1px solid var(--rule); }
.press-tabs button { position: relative; display: flex; justify-content: center; align-items: center; gap: 10px; width: 100%; min-height: 48px; border: 0; background: transparent; color: var(--sepia); font: 700 16px var(--serif); cursor: pointer; transition: background-color 0.3s, color 0.3s; }
.press-tabs button span { font: 12px var(--mono); }
.press-tabs button:hover { background: var(--tint); color: var(--ink); }
.press-tabs button[aria-current] { background: var(--ink); color: var(--paper); }
.press-tabs button::after { content: ''; position: absolute; left: 0; bottom: 0; width: 100%; height: 4px; background: var(--press); transform: scaleX(0); transform-origin: left; }
.press-tabs li.done button::after { transform: scaleX(1); }
.press-tabs button[aria-current]::after { transform: scaleX(var(--p, 0)); }
.press-sheets { display: grid; flex: 1; min-height: 0; }
.sheet { grid-area: 1 / 1; display: grid; grid-template-columns: 5fr 7fr; grid-template-rows: minmax(0, 1fr); min-height: 0; visibility: hidden; }
.sheet.on { visibility: visible; }
.sheet-story { min-height: 0; overflow: hidden; padding: 16px 28px 0 0; border-right: 1px solid var(--ink); }
.sheet-no { margin: 0; font: 400 clamp(64px, 13svh, 128px)/0.9 var(--serif-en); color: var(--press); }
.sheet h3 { margin: 8px 0; padding-bottom: 8px; border-bottom: 3px solid var(--ink); font-size: clamp(32px, 6svh, 56px); font-weight: 900; line-height: 1.2; letter-spacing: -0.03em; }
.sheet-deck { margin: 0 0 12px; font-size: 20px; font-weight: 700; line-height: 1.5; }
.sheet-body { margin: 0 0 12px; font-size: 16px; text-align: justify; }
.sheet-body::first-letter { float: left; margin: 4px 8px 0 0; font-size: 52px; font-weight: 900; line-height: 1; }
.sheet ul { margin: 0; padding: 8px 0 0; border-top: 1px solid var(--rule); list-style: none; }
.sheet ul li { padding: 4px 0; border-bottom: 1px dashed var(--rule); font-size: 15px; font-weight: 700; }
.sheet ul li::before { content: '■ '; font-size: 10px; color: var(--press); }
.sheet figure { display: flex; flex-direction: column; min-height: 0; margin: 0; padding: 16px 0 0 28px; }
.sheet-photo { position: relative; flex: 1; min-height: 0; overflow: hidden; border: 3px solid var(--ink); background: var(--card); cursor: zoom-in; }
.sheet-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; filter: grayscale(1) sepia(0.35) contrast(1.05); transform-origin: var(--x, 50%) var(--y, 50%); transition: filter 0.35s, scale 0.35s; }
.sheet-photo::after { content: ''; position: absolute; inset: 0; background: radial-gradient(rgb(41 37 31 / 0.22) 1px, transparent 1.4px) 0 0 / 5px 5px; pointer-events: none; }
.sheet-photo.zoom img { filter: none; scale: 2.2; }
.sheet-photo.zoom::after { display: none; }
.sheet figcaption { display: flex; justify-content: space-between; gap: 16px; padding-top: 8px; }
.sheet figcaption .hint { color: var(--sepia); }
/* 새 면이 인쇄되는 움직임 */
.sheet.on .sheet-no, .sheet.on h3 { animation: print-in 0.6s cubic-bezier(0.65, 0, 0.35, 1) both; }
.sheet.on h3 { animation-delay: 0.1s; }
.sheet.on .sheet-deck, .sheet.on .sheet-body, .sheet.on ul li { animation: ink-in 0.5s ease-out 0.25s both; }
.sheet.on ul li:nth-child(2) { animation-delay: 0.35s; }
.sheet.on ul li:nth-child(3) { animation-delay: 0.45s; }
.sheet.on .sheet-photo { animation: print-in 0.8s cubic-bezier(0.65, 0, 0.35, 1) 0.1s both; }
@keyframes print-in { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
@keyframes ink-in { from { opacity: 0; translate: 0 8px; } }
/* 좁거나 낮은 화면에서는 고정하지 않고 다섯 면을 차례로 보여줍니다. */
@media (max-width: 900px), (max-height: 640px) {
  .press { height: auto; }
  .press-stage { position: static; height: auto; }
  .press-tabs, .press-count { display: none; }
  .press-head { grid-template-columns: minmax(0, 1fr); justify-items: center; }
  .sheet { scroll-margin-top: 72px; }
  .sheet-ed { display: block; }
  .press-sheets { display: block; }
  .sheet, .sheet.on { visibility: visible; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto; padding: 24px 0; border-bottom: 3px double var(--ink); }
  .sheet-story { padding: 0; border-right: 0; }
  .sheet figure { padding: 16px 0 0; }
  .sheet-photo { flex: none; aspect-ratio: 4 / 3; }
  .sheet.on * { animation: none; }
}

/* 첫 화면: 활자 조판, 속보, 형광 밑줄, 오늘의 1면 */
.type { display: inline-block; animation: typeset 0.55s cubic-bezier(0.2, 1.4, 0.4, 1) calc(var(--wait) + var(--i) * 0.055s) both; }
.type > span { display: inline-block; transition: translate 0.25s, color 0.25s, rotate 0.25s; }
.type:hover > span { translate: 0 -10px; rotate: -4deg; color: #E58A4E; }
@keyframes typeset { from { opacity: 0; translate: 0 -0.45em; scale: 1.5; } }
.flash { display: flex; align-items: center; gap: 16px; min-height: 48px; overflow: hidden; border-bottom: 3px double var(--ink); }
.flash .tag { background: var(--press); color: #F1ECE2; font-weight: 700; }
.flash a { flex: 1; min-width: 0; overflow: hidden; color: var(--ink); font-size: 16px; text-decoration: none; text-overflow: ellipsis; white-space: nowrap; animation: flip 0.45s ease-out both; }
.flash a:hover { text-decoration: underline; text-underline-offset: 4px; }
.flash a b { margin-right: 8px; color: var(--press); }
.flash button { flex: none; min-width: 76px; min-height: 36px; border: 1px solid var(--rule); background: transparent; color: var(--sepia); font: 12px var(--mono); cursor: pointer; }
@keyframes flip { from { opacity: 0; translate: 0 100%; } }
.front .headline { font-size: clamp(32px, 3.9vw, 54px); }
.headline .line { display: block; animation: print-in 0.9s cubic-bezier(0.65, 0, 0.35, 1) calc(var(--wait) + 0.8s) both; }
.headline .line + .line { animation-delay: calc(var(--wait) + 1.15s); }
.headline mark { background: linear-gradient(color-mix(in srgb, var(--press) 38%, transparent), color-mix(in srgb, var(--press) 38%, transparent)) no-repeat 0 88% / 100% 0.34em; color: inherit; animation: marker 0.7s ease-out calc(var(--wait) + 2.1s) both; }
.headline:hover mark { animation-name: marker-again; animation-delay: 0s; }
@keyframes marker { from { background-size: 0% 0.34em; } }
@keyframes marker-again { from { background-size: 0% 0.34em; } }
@media (max-width: 900px) {
  .flash { gap: 8px; }
  .flash a { font-size: 14px; }
  .flash button { min-width: 64px; }
}
/* 글자를 낱개로 나누면 자간 보정이 빠져 폭이 늘어나므로 제호를 조금 줄입니다. */
@media (min-width: 901px) { .front .masthead { font-size: min(148px, 10.6vw); } }
@media (min-width: 901px) and (max-height: 800px) {
  .front .masthead { font-size: min(112px, 9vw); padding: 8px 0 20px; }
  .front .lead { gap: 16px; padding: 16px 0; }
}

/* 오른쪽 아래 고정 바로가기 */
.dock { position: fixed; right: 16px; bottom: 16px; z-index: 6; display: flex; flex-direction: column; align-items: flex-end; gap: 8px; }
.dock .btn:not(.primary) { background: var(--paper); }
@media (max-width: 900px) {
  .dock { right: 8px; bottom: 8px; flex-direction: row; gap: 6px; font-size: 13px; }
  footer, .story .page { padding-bottom: 88px; }
}
~~~~

## `src/styles/detail.css`

~~~~css
/* 상세 = 신문의 속지. 면 머리, 큰 제목, 리드 사진과 요약 상자, 장별 기사. */
.story { --head: 112px; position: fixed; inset: 0; z-index: 10; overflow: auto; background: var(--paper); scroll-padding-top: var(--head); animation: from-below 0.45s ease-out; }
.story:focus { outline: none; }
.story h2, .story h3, .story h4, .story p, .story ul, .story ol, .story figure, .story blockquote, .story dl, .story dd { margin: 0; padding: 0; }
.story ul, .story ol { list-style: none; }
.story h2, .story h3, .story h4 { font-family: var(--serif); word-break: keep-all; }
.story p, .story li, .story dd { word-break: keep-all; overflow-wrap: anywhere; }

.story-head { position: sticky; top: 0; z-index: 5; background: var(--paper); border-bottom: 1px solid var(--ink); }
.story-bar, .story-nav, .page { width: min(1200px, 100% - 40px); margin: 0 auto; }
.story-bar { display: flex; align-items: center; gap: 16px; min-height: 64px; }
.story-logo { font-family: var(--serif-en); font-size: 28px; line-height: 1; }
.story-crumb { margin-right: auto; padding-left: 16px; border-left: 1px solid var(--rule); font: 700 14px var(--serif); color: var(--press); }
.story .close { display: inline-flex; flex: none; align-items: center; justify-content: center; }
.story-nav { display: flex; overflow-x: auto; border-top: 3px double var(--ink); }
.story-nav button { flex: 1 0 auto; min-height: 44px; padding: 0 16px; border: 0; background: transparent; color: var(--sepia); font: 700 14px var(--serif); cursor: pointer; }
.story-nav button + button { border-left: 1px solid var(--rule); }
.story-nav button:hover { color: var(--ink); }
.story-nav button[aria-current] { background: var(--ink); color: var(--paper); }

.folio-line { display: flex; justify-content: space-between; gap: 12px; padding: 8px 0 !important; border-bottom: 1px solid var(--rule); font: 13px var(--mono); color: var(--sepia); }
.lede { padding: 40px 0 28px; border-bottom: 1px solid var(--ink); }
.kicker-line { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; font: 700 16px var(--serif); color: var(--press); }
.story .lede h2 { max-width: 18em; padding: 16px 0; font-size: clamp(34px, 5vw, 68px); font-weight: 900; line-height: 1.18; letter-spacing: -0.035em; }
.standfirst { max-width: 40em; font: 600 clamp(18px, 1.8vw, 24px)/1.6 var(--serif); color: var(--sepia); }
.byline { display: flex; flex-wrap: wrap; gap: 6px 20px; padding-top: 20px !important; font-size: 14px; color: var(--sepia); }
.byline b { color: var(--ink); }

.front-grid { display: grid; grid-template-columns: minmax(0, 8fr) minmax(0, 4fr); gap: 32px; padding: 32px 0 48px; }
.lead-photo { align-self: start; }
.lead-photo img { display: block; width: 100%; border: 1px solid var(--ink); }
.story figcaption { padding-top: 10px; border-bottom: 1px solid var(--rule); padding-bottom: 8px; font-size: 13px; color: var(--sepia); }
.glance { align-self: start; border: 1px solid var(--rule); background: var(--card); padding: 0 20px 20px !important; }
.story .glance h3 { padding: 12px 0; border-bottom: 1px solid var(--ink); font-size: 18px; font-weight: 900; }
.glance-figure { padding: 16px 0; border-bottom: 1px solid var(--rule); }
.glance-figure strong { display: block; font: 400 84px/1 var(--serif-en); color: var(--press); }
.swap-line { margin-top: 10px !important; font: 700 20px var(--serif); }
.swap-line s { color: var(--sepia); font-weight: 400; }
.swap-line b { padding: 0 6px; background: var(--ink); color: var(--paper); }
.glance-figure .swap-line.lead { display: flex; flex-direction: row; flex-wrap: wrap; align-items: center; gap: 4px 6px; margin: 0 0 12px !important; font-size: 28px; line-height: 1.4; }
.glance-note { margin-top: 10px !important; font: 12px var(--mono); color: var(--sepia); }
.story .glance dl { display: block; border: 0; padding: 16px 0 0; }
.glance dt { font: 700 13px var(--serif); color: var(--press); }
.story .glance dd { margin-bottom: 14px; font-size: 15px; line-height: 1.65; }
.glance-action { margin-top: 16px; }
.glance-action:empty { display: none; }

.sec { display: grid; grid-template-columns: 200px minmax(0, 1fr); gap: 40px; padding: 56px 0 64px; border-top: 6px solid var(--ink); }
.sec-head { position: sticky; top: calc(var(--head) + 24px); align-self: start; }
.sec-head span { display: inline-block; padding: 2px 10px; background: var(--press); color: #F1ECE2; font: 700 14px var(--mono); }
.sec-head p { padding: 10px 0 4px !important; font: 400 44px/1 var(--serif-en); }
.sec-head b { font: 700 18px var(--serif); }
.sec-body { display: flex; flex-direction: column; gap: 24px; min-width: 0; }
.story .sub { padding-top: 40px; border-top: 1px solid var(--ink); font-size: clamp(24px, 2.6vw, 34px); font-weight: 900; line-height: 1.35; letter-spacing: -0.025em; }
.story .sec-body > .sub:first-child { padding-top: 0; border-top: 0; }
.story .body { max-width: 40em; font-size: 18px; line-height: 1.85; }
.story h4 { font-size: 18px; font-weight: 900; line-height: 1.45; }

/* 큰 숫자 */
.numbers { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.numbers li { display: flex; flex-direction: column; gap: 8px; padding: 24px 20px; background: var(--card); border: 1px solid var(--ink); }
.numbers li:first-child { background: var(--ink); color: var(--paper); }
.numbers strong { word-break: keep-all; font: 400 clamp(30px, 3vw, 40px)/1.1 var(--serif-en), var(--serif); }
.numbers cite { margin-top: auto; padding-top: 10px; border-top: 1px solid var(--rule); font: normal 12px/1.5 var(--mono); opacity: 0.75; }

/* 카드 */
.cards3, .cards2, .points, .kpt, .compare { display: grid; gap: 16px; }
.cards3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.cards2, .points { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.card-item, .points li, .kpt li, .compare li { display: flex; flex-direction: column; gap: 10px; padding: 20px; background: var(--card); border: 1px solid var(--rule); transition: translate 0.25s, box-shadow 0.25s; }
.card-item:hover, .points li:hover { translate: 0 -4px; box-shadow: 6px 6px 0 var(--ink); }
.card-item.hold { background: transparent; border-style: dashed; border-top-style: solid; border-top-color: var(--rule); }
.card-top { display: flex; justify-content: space-between; align-items: center; }
.badge { padding: 2px 12px; background: var(--press); color: #F1ECE2; font: 700 16px var(--mono); }
.hold .badge { background: var(--sepia); }
.big-no { font: 400 40px/1 var(--serif-en); color: var(--press); }
.stamp-mark { display: inline-block; align-self: flex-start; padding: 2px 10px; border: 2px solid var(--press); color: var(--press); font: normal 700 13px var(--serif); rotate: -3deg; }
.pair { display: flex; flex-direction: column; gap: 2px; font-size: 15px; line-height: 1.6; }
.pair span { font: 700 12px var(--mono); color: var(--press); }
.points li b, .kpt li b, .compare li b { font: 900 17px/1.45 var(--serif); }
.points li p, .kpt li p { font-size: 15px; line-height: 1.7; }
.kpt { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.kpt li b { font: 400 34px/1 var(--serif-en); color: var(--press); }
.compare { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.compare li p { font: 700 20px/1.6 var(--serif); }
.compare li[data-head="Before"] { background: transparent; color: var(--sepia); border-top-color: var(--rule); }
.compare li[data-head="After"] { background: var(--ink); color: var(--paper); border-color: var(--ink); }

.score strong { font: 400 72px/1 var(--serif-en); color: var(--press); }
.pips { display: flex; gap: 6px; }
.pips i { width: 100%; height: 10px; border: 1px solid var(--ink); }
.pips i.full { background: var(--ink); }

/* 흐름과 여정 */
.flow { display: flex; flex-wrap: wrap; gap: 12px 34px; counter-reset: flow; }
.flow li { position: relative; padding: 12px 18px; background: var(--card); border: 2px solid var(--ink); font: 700 15px var(--serif); }
.flow li + li::before { content: '→'; position: absolute; right: calc(100% + 9px); top: 50%; translate: 0 -50%; color: var(--press); }
.journey-wrap { position: relative; }
.story .journey { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0 8px; list-style: none; }
.journey li { position: relative; display: flex; flex-direction: column; align-items: center; gap: 14px; text-align: center; font-size: 14px; line-height: 1.6; word-break: keep-all; }
.journey .node { position: relative; z-index: 1; flex: none; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--ink); color: var(--paper); font: 700 16px/1 var(--mono); }
.journey .link { position: absolute; top: 19px; left: calc(50% + 26px); width: calc(100% - 44px); height: 2px; background: var(--ink); transform-origin: left; }
.journey .link::after { content: ''; position: absolute; top: -5px; right: -1px; border-block: 6px solid transparent; border-left: 9px solid var(--ink); }
.journey .stage { display: flex; flex-direction: column; gap: 12px; width: 100%; }
.journey .bubble { position: relative; display: grid; place-content: center; min-height: 92px; padding: 12px; border: 1px solid var(--ink); border-radius: 14px; background: var(--card); }
.journey .bubble::before { content: ''; position: absolute; top: -6px; left: calc(50% - 5px); width: 10px; height: 10px; border-top: 1px solid var(--ink); border-left: 1px solid var(--ink); background: var(--card); rotate: 45deg; }
.journey .stage .pair { justify-content: center; text-align: center; }
.journey .chance { width: 100%; margin-top: auto; padding: 10px 8px; background: var(--card); font-weight: 700; }
.journey .chance span { display: block; color: var(--press); font-size: 12px; }
.journey .end .node { background: var(--press); color: #fff; }
.journey .end .bubble { border: 2px solid var(--press); }
.journey .end .bubble::before { border-color: var(--press); border-width: 2px 0 0 2px; }
.story.motion .journey li > :is(.node, .stage, .chance) { opacity: 0; transition: opacity 0.4s, translate 0.4s; }
.story.motion .journey .stage, .story.motion .journey .chance { translate: 0 14px; }
.story.motion .journey .link { scale: 0 1; transition: scale 0.35s linear; }
.story.motion .journey-wrap:has(.audit-cue[data-in]) li > :is(.node, .stage, .chance) { opacity: 1; translate: 0 0; transition-delay: calc(var(--i) * 0.7s + 0.2s); }
.story.motion .journey-wrap:has(.audit-cue[data-in]) .link { scale: 1 1; transition-delay: calc(var(--i) * 0.7s + 0.55s); }
.story.motion .journey-wrap:has(.audit-cue[data-in]) .node { animation: badge-pop 0.55s ease-in-out calc(var(--i) * 0.7s + 0.35s); }
@media (max-width: 900px) {
  .story .journey { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  .journey li { display: grid; grid-template-columns: 40px minmax(0, 1fr); gap: 12px 16px; align-items: start; text-align: left; }
  .journey .node { grid-row: 1 / span 2; }
  .journey .link { top: 44px; left: 19px; width: 2px; height: calc(100% - 22px); transform-origin: top; }
  .journey .link::after { top: auto; right: auto; bottom: -1px; left: -5px; border-inline: 6px solid transparent; border-top: 9px solid var(--ink); border-bottom: 0; }
  .journey .bubble { min-height: 0; place-content: start; }
  .journey .bubble::before { display: none; }
  .journey .stage .pair { justify-content: start; text-align: left; }
  .story.motion .journey .link { scale: 1 0; }
  .story.motion .journey-wrap:has(.audit-cue[data-in]) .link { scale: 1 1; }
}
.steps-line { counter-reset: s; }
.steps-line li { display: flex; align-items: center; gap: 16px; padding: 10px 0; font-size: 17px; position: relative; }
.steps-line b { position: relative; z-index: 1; display: grid; flex: none; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--ink); color: var(--paper); font: 700 15px var(--mono); }
.steps-line li:not(:last-child)::after { content: ''; position: absolute; left: 19px; top: 50%; bottom: -50%; width: 2px; background: var(--ink); }
.changes { display: flex; flex-direction: column; gap: 16px; }
.changes li { display: grid; grid-template-columns: minmax(0, 1fr) 40px minmax(0, 1fr); align-items: stretch; }
.changes .pair { padding: 16px !important; border: 1px solid var(--rule); }
.changes .pair ~ .pair { background: var(--card); border: 2px solid var(--ink); font-weight: 700; }
.changes .arrow { align-self: center; justify-self: center; font-size: 24px; color: var(--press); }
.changes .how { grid-column: 1 / -1; padding: 10px 16px !important; background: var(--ink); color: var(--paper); font-size: 14px; }
.verdicts { border-top: 2px solid var(--ink); }
.verdicts li { display: grid; grid-template-columns: minmax(0, 2fr) repeat(auto-fit, minmax(110px, 1fr)); align-items: center; gap: 16px; padding: 18px 0; border-bottom: 1px solid var(--rule); }
.verdicts .stamp-mark { justify-self: end; align-self: center; }

/* 강조 */
.hypo { display: grid; grid-template-columns: minmax(0, 1fr) 40px minmax(0, 1fr); align-items: center; }
.hypo p { display: flex; flex-direction: column; gap: 10px; height: 100%; padding: 24px !important; background: var(--card); border: 2px solid var(--ink); font: 700 18px/1.7 var(--serif); }
.hypo p:last-child { background: var(--ink); color: var(--paper); }
.hypo b { font: 400 40px/1 var(--serif-en); color: var(--press); }
.hypo > span { justify-self: center; font-size: 26px; }
.story .pull { padding: 28px 0; border-block: 3px double var(--ink); text-align: center; }
.pull blockquote { font: 900 clamp(24px, 3vw, 36px)/1.45 var(--serif); }
.story .pull figcaption { border: 0; }
.note-box { display: flex; gap: 16px; align-items: flex-start; padding: 16px 20px; border: 1px solid var(--rule); background: var(--card); }
.note-box b { flex: none; font: 900 15px var(--serif); color: var(--press); }
.note-box p { font-size: 16px; line-height: 1.7; }
.legend { display: flex; flex-wrap: wrap; gap: 8px 24px; font-size: 14px; }
.legend b { margin-right: 8px; padding: 1px 8px; background: var(--press); color: #F1ECE2; font-family: var(--mono); }
.story .chips { display: flex; flex-wrap: wrap; gap: 8px; }
.chips li { padding: 6px 14px; border: 1px solid var(--ink); border-radius: 99px; font: 13px var(--mono); }
.swatches { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 12px; }
.swatches li { display: flex; flex-direction: column; font: 13px var(--mono); border: 1px solid var(--rule); padding: 8px !important; background: var(--card); }
.swatches span { height: 72px; margin-bottom: 8px; }

/* 화면과 사진 */
.shot img { display: block; width: 100%; height: auto; }
.frame-box { border: 2px solid var(--ink); background: #fff; box-shadow: 8px 8px 0 var(--ink); }
.window .frame-box { margin-right: 8px; }
/* 화면 틀 안에 여백을 둬서 목업이 답답하지 않게 */
.window .frame-box img { padding: clamp(16px, 4vw, 48px); }
.photo-row .frame-box img { padding: 14px; }
.dots { position: relative; display: block; height: 28px; border-bottom: 2px solid var(--ink); background: var(--card); }
.dots::before { content: ''; position: absolute; top: 10px; left: 10px; width: 8px; height: 8px; border-radius: 50%; background: var(--ink); box-shadow: 14px 0 var(--sepia), 28px 0 var(--rule); }
.device { width: min(300px, 100%); height: 580px; margin: 0 auto; overflow: auto; border: 10px solid var(--ink); border-radius: 36px; background: #fff; scrollbar-width: none; }
.phone figcaption { text-align: center; border: 0 !important; }
.annotated { display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 32px; align-items: center; }
.story .annotated .points { grid-template-columns: minmax(0, 1fr); }
.trio { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; text-align: center; }
.trio .device { height: 500px; }
.photo-row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.photo-row.n1 { grid-template-columns: minmax(0, 560px); }
.photo-row.n2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.photo-row .frame-box { box-shadow: none; border-width: 1px; }

/* 다음 기사 */
.more { padding: 32px 0 64px; border-top: 6px solid var(--ink); }
.story .more h3 { padding-bottom: 16px; font-size: 22px; font-weight: 900; }
.more-card { display: grid; grid-template-columns: minmax(0, 320px) minmax(0, 1fr); gap: 24px; width: 100%; padding: 16px; border: 1px solid var(--ink); background: var(--card); color: var(--ink); text-align: left; font: 16px/1.6 var(--serif); cursor: pointer; transition: box-shadow 0.25s, translate 0.25s; }
.more-card:hover, .more-card:focus-visible { translate: 0 -4px; box-shadow: 8px 8px 0 var(--press); }
.more-card img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: top; }
.more-card span { display: flex; flex-direction: column; justify-content: center; gap: 8px; }
.more-card em { font: normal 13px var(--mono); color: var(--press); }
.more-card b { font-size: 36px; font-weight: 900; line-height: 1.3; }
.more-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px; }

/* 읽는 순서대로 하나씩 나타납니다. */
.story.motion [data-rv] { opacity: 0; translate: 0 32px; transition: opacity 0.6s, translate 0.6s cubic-bezier(0.2, 0.8, 0.3, 1); }
.story.motion [data-rv][data-in] { opacity: 1; translate: 0 0; }
.story.motion :is(ul, ol)[data-rv] > li { opacity: 0; translate: 0 20px; transition: opacity 0.4s, translate 0.4s, box-shadow 0.25s; }
.story.motion :is(ul, ol)[data-rv][data-in] > li { opacity: 1; translate: 0 0; transition-delay: 0.15s; }
.story.motion :is(ul, ol)[data-rv][data-in] > li:nth-child(2) { transition-delay: 0.3s; }
.story.motion :is(ul, ol)[data-rv][data-in] > li:nth-child(3) { transition-delay: 0.45s; }
.story.motion :is(ul, ol)[data-rv][data-in] > li:nth-child(4) { transition-delay: 0.6s; }
.story.motion :is(ul, ol)[data-rv][data-in] > li:nth-child(n + 5) { transition-delay: 0.75s; }

@media (max-width: 900px) {
  .front-grid, .sec { grid-template-columns: minmax(0, 1fr); }
  .sec { gap: 20px; padding: 40px 0; }
  .sec-head { position: static; display: flex; align-items: center; gap: 12px; }
  .sec-head p { padding: 0 !important; font-size: 34px; }
  .numbers, .cards3, .kpt, .trio, .photo-row.n3, .annotated, .hypo, .more-card { grid-template-columns: minmax(0, 1fr); }
  .hypo > span { padding: 6px; rotate: 90deg; }
  .verdicts li { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  .verdicts .stamp-mark { justify-self: start; }
}
@media (max-width: 600px) {
  .cards2, .points, .compare { grid-template-columns: minmax(0, 1fr); }
  .changes li { grid-template-columns: minmax(0, 1fr); }
  .changes .arrow { rotate: 90deg; }
  .story-logo, .folio-line span:nth-child(2) { display: none; }
  .story-crumb { padding: 0; border: 0; }
}

/* 점검 캡처: 문제를 하나씩, 번호는 살짝 커졌다 작아지게 */
.audit { display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 16px 56px; }
.audit-screen { padding: 12px; border: 2px solid var(--ink); background: #fff; }
.audit-crop { position: relative; aspect-ratio: 534 / 1089; overflow: hidden; }
.audit-crop img { position: absolute; top: 0; left: 0; width: auto; max-width: none; height: 100%; }
.audit b { display: grid; place-items: center; border-radius: 50%; background: var(--press); color: #fff; font: 700 16px/1 var(--mono); }
.audit .mark { position: absolute; width: 22px; height: 22px; translate: -50% -50%; font-size: 12px; }
.audit-cue { position: absolute; top: 62%; left: 0; width: 1px; height: 1px; }
.story .audit-list { position: relative; list-style: none; }
/* 카드를 화면의 번호와 같은 높이에 놓고, 가이드선으로 잇습니다. (휴대폰 폭 272px = 300 - 여백·테두리 28) */
.audit-list li { position: absolute; left: 0; right: 0; top: calc(14px + (100% - 28px) * var(--y) / 100); translate: 0 -50%; display: flex; align-items: center; gap: 16px; padding: 14px 20px; border: 1px solid var(--ink); background: var(--card); font: 700 18px/1.4 var(--serif); word-break: keep-all; }
.audit-list .guide { position: absolute; top: calc(50% - 1px); right: 100%; width: calc(56px + 14px + (100 - var(--x)) * 2.72px - 10px); border-top: 2px dashed var(--press); transform-origin: left; }
.audit-list b { flex: none; width: 40px; height: 40px; }
.audit figcaption { grid-column: 1 / -1; color: var(--sepia); font-size: 13px; }
.story.motion .audit .mark, .story.motion .audit-list li { opacity: 0; transition: opacity 0.4s; }
.story.motion .audit:has(.audit-cue[data-in]) .mark,
.story.motion .audit:has(.audit-cue[data-in]) .audit-list li { opacity: 1; transition-delay: calc(var(--i) * 0.9s + 0.3s); }
.story.motion .audit .guide { scale: 0 1; transition: scale 0.4s linear; }
.story.motion .audit:has(.audit-cue[data-in]) .guide { scale: 1 1; transition-delay: calc(var(--i) * 0.9s + 0.5s); }
.story.motion .audit:has(.audit-cue[data-in]) .mark,
.story.motion .audit:has(.audit-cue[data-in]) .audit-list b { animation: badge-pop 0.6s ease-in-out calc(var(--i) * 0.9s + 0.5s); }
@keyframes badge-pop { 50% { scale: 1.45; } }
@media (max-width: 600px) {
  .audit { grid-template-columns: minmax(0, 1fr); }
  .audit-screen { width: min(100%, 280px); margin-inline: auto; }
  .story .audit-list { display: grid; gap: 12px; }
  .audit-list li { position: static; translate: none; }
  .audit-list .guide { display: none; }
}

@media (max-width: 900px) {
  .journey-wrap .audit-cue { top: 120px; }
}
@media (min-width: 901px) {
  .cards3:has(> li:nth-child(4):last-child) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

/* 구현 사이트 캡처는 여백 없이 창에 꽉 채워 보여준다 */
.story .window .frame-box img[src*="screen-"] { padding: 0; }

/* 개요의 바로가기: 구현 사이트 · 피그마 · 깃허브 */
.lede-links { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 20px; }
.story .lede-links .btn:disabled { opacity: 0.45; cursor: default; }
.story .lede-links .btn:disabled .btn-fill { display: none; }
~~~~

## `.github/workflows/deploy.yml`

~~~~yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: lts/*
          cache: npm
      - run: npm ci
      # 저장소 이름을 주소의 경로로 씁니다. 이름을 바꿔도 따라갑니다.
      - run: npm run build -- --base=/${{ github.event.repository.name }}/
      - uses: actions/configure-pages@v6
      - uses: actions/upload-pages-artifact@v5
        with:
          path: ./dist
      - id: deployment
        uses: actions/deploy-pages@v5
~~~~
