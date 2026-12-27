// Work 카드와 ARCHIVE에서 PROCESS 지면의 원하는 판·면을 엽니다.
export const openPress = (id, step = 0) => (event) => {
  // 새 탭으로 열기 같은 조합키 클릭은 브라우저에 맡깁니다.
  if (event.metaKey || event.ctrlKey || event.shiftKey) return
  event.preventDefault()
  window.dispatchEvent(new CustomEvent('press:open', { detail: { id, step } }))
}

