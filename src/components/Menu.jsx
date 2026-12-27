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
