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


