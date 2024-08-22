// color palette for tokens
const COLORS = [
  '#264653', '#2a9d8f', '#e9c46a', '#f4a261', '#e76f51',
  '#606c38', '#283618', '#dda15e', '#bc6c25', '#6d6875',
  '#b5838d', '#e5989b', '#ffb4a2', '#ffcdb2', '#6930c3',
]

export function renderTokens(tokens) {
  const container = document.createElement('div')
  container.className = 'token-list'

  tokens.forEach((token, idx) => {
    const span = document.createElement('span')
    span.className = 'token'
    // BUG: this maps colors by index which causes overlapping ranges
    // to get the same color when they shouldnt
    span.style.backgroundColor = COLORS[token.id % COLORS.length]
    span.style.color = '#fff'
    span.textContent = token.text.replace(/\n/g, '\u21b5').replace(/ /g, '\u00b7')
    span.title = `ID: ${token.id} | Pos: ${token.start}-${token.end}`

    span.addEventListener('mouseenter', () => {
      span.style.opacity = '0.8'
      span.style.transform = 'scale(1.05)'
    })
    span.addEventListener('mouseleave', () => {
      span.style.opacity = '1'
      span.style.transform = 'scale(1)'
    })

    container.appendChild(span)
  })

  return container
}
