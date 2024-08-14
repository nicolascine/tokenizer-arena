import './styles.css'

const app = document.querySelector('#app')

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
    // TODO: wire up tokenizer comparison
    console.log('input:', e.target.value.length, 'chars')
  })

  inputSection.appendChild(textarea)

  // placeholder for comparison panels
  const compArea = document.createElement('div')
  compArea.className = 'comparison-view'
  compArea.innerHTML = '<p style="color:#666">Comparison will appear here...</p>'

  container.appendChild(header)
  container.appendChild(inputSection)
  container.appendChild(compArea)

  app.appendChild(container)
}

init()
