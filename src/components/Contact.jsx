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
