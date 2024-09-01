import { tokenize } from '../tokenizers/index'

export function createStatsPanel() {
  const element = document.createElement('div')
  element.className = 'stats-panel'

  function update(text, tokenizerIds) {
    element.innerHTML = ''

    const results = tokenizerIds.map(id => {
      const tokens = tokenize(text, id)
      return {
        id,
        count: tokens.length,
        unique: new Set(tokens.map(t => t.id)).size,
        ratio: (text.length / tokens.length).toFixed(2),
      }
    })

    const table = document.createElement('table')
    table.innerHTML = `
      <thead>
        <tr>
          <th>Tokenizer</th>
          <th>Tokens</th>
          <th>Unique</th>
          <th>Chars/Token</th>
        </tr>
      </thead>
      <tbody>
        ${results.map(r => `
          <tr>
            <td>${r.id}</td>
            <td>${r.count}</td>
            <td>${r.unique}</td>
            <td>${r.ratio}</td>
          </tr>
        `).join('')}
      </tbody>
    `

    // diff indicator
    if (results.length === 2) {
      const diff = results[0].count - results[1].count
      const diffEl = document.createElement('div')
      diffEl.className = 'diff-indicator'
      if (diff > 0) {
        diffEl.textContent = `${results[0].id} uses ${diff} more tokens`
      } else if (diff < 0) {
        diffEl.textContent = `${results[1].id} uses ${Math.abs(diff)} more tokens`
      } else {
        diffEl.textContent = 'Same token count!'
      }
      element.appendChild(diffEl)
    }

    element.appendChild(table)
  }

  return { element, update }
}
