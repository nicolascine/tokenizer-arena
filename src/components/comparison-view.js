import { tokenize } from '../tokenizers/index'
import { renderTokens } from './token-display'

export function createComparisonView() {
  const element = document.createElement('div')
  element.className = 'comparison-view'

  function update(text, tokenizerIds) {
    element.innerHTML = ''

    const panels = document.createElement('div')
    panels.className = 'panels'

    tokenizerIds.forEach(id => {
      const panel = document.createElement('div')
      panel.className = 'panel'

      try {
        const tokens = tokenize(text, id)
        const header = document.createElement('div')
        header.className = 'panel-header'
        header.textContent = `${id} (${tokens.length} tokens)`

        const body = document.createElement('div')
        body.className = 'panel-body'
        body.appendChild(renderTokens(tokens))

        panel.appendChild(header)
        panel.appendChild(body)
      } catch(e) {
        panel.innerHTML = `<div class="error">Error: ${e.message}</div>`
      }

      panels.appendChild(panel)
    })

    element.appendChild(panels)
  }

  return { element, update }
}
