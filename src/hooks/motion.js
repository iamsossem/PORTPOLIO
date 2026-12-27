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
