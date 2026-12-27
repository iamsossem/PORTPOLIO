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
