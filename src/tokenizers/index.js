import { tiktokenAdapter } from './tiktoken-adapter'
import { simpleBPE } from './simple-bpe'

const tokenizers = {
  cl100k: {
    name: 'GPT-4 (cl100k_base)',
    encode: (text) => tiktokenAdapter(text, 'cl100k_base'),
  },
  p50k: {
    name: 'GPT-3.5 (p50k_base)',
    encode: (text) => tiktokenAdapter(text, 'p50k_base'),
  },
  simple_bpe: {
    name: 'Simple BPE',
    encode: (text) => simpleBPE(text),
  }
}

export function getTokenizer(id) {
  return tokenizers[id] || null
}

export function listTokenizers() {
  return Object.entries(tokenizers).map(([id, t]) => ({
    id,
    name: t.name
  }))
}

export function tokenize(text, tokenizerId) {
  const t = tokenizers[tokenizerId]
  if (!t) throw new Error(`Unknown tokenizer: ${tokenizerId}`)
  return t.encode(text)
}
