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
