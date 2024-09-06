import './styles.css'
import { createComparisonView } from './components/comparison-view'
import { createStatsPanel } from './components/stats-panel'
import { presets } from './presets'

const app = document.querySelector('#app')

// state
let currentText = ''
let selectedTokenizers = ['cl100k', 'p50k']

function init() {
  const container = document.createElement('div')
  container.className = 'container'

  // header
  const header = document.createElement('header')
  header.innerHTML = `
    <h1>Tokenizer Arena</h1>
    <p class="subtitle">Compare how different LLM tokenizers break down your text</p>
  `

  // input area
  const inputSection = document.createElement('div')
  inputSection.className = 'input-section'

  const textarea = document.createElement('textarea')
  textarea.placeholder = 'Paste your text here...'
  textarea.rows = 6
  textarea.addEventListener('input', (e) => {
    currentText = e.target.value
    updateComparison()
  })

  // presets
  const presetsBar = document.createElement('div')
  presetsBar.className = 'presets-bar'
  presets.forEach(preset => {
    const btn = document.createElement('button')
    btn.textContent = preset.label
    btn.className = 'preset-btn'
    btn.onclick = () => {
      textarea.value = preset.text
      currentText = preset.text
      updateComparison()
    }
    presetsBar.appendChild(btn)
  })

  inputSection.appendChild(textarea)
  inputSection.appendChild(presetsBar)

  // comparison
  const compView = createComparisonView()
  const stats = createStatsPanel()

  container.appendChild(header)
  container.appendChild(inputSection)
  container.appendChild(stats.element)
  container.appendChild(compView.element)

  app.appendChild(container)

  // expose for updates
  window.__compView = compView
  window.__stats = stats
}

function updateComparison() {
  if (!currentText) return
  window.__compView.update(currentText, selectedTokenizers)
  window.__stats.update(currentText, selectedTokenizers)
}

init()
