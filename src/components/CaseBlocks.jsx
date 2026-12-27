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


