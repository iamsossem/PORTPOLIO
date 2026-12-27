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



