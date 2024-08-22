import './styles.css'
import { createComparisonView } from './components/comparison-view'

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

  inputSection.appendChild(textarea)

  // comparison
  const compView = createComparisonView()

  container.appendChild(header)
  container.appendChild(inputSection)
  container.appendChild(compView.element)

  app.appendChild(container)

  // expose for updates
  window.__compView = compView
}

function updateComparison() {
  if (!currentText) return
  window.__compView.update(currentText, selectedTokenizers)
}

init()
