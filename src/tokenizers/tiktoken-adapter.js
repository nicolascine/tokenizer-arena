import { encode, decode } from 'gpt-tokenizer'

// adapter for gpt-tokenizer library
// maps our internal encoding names to the library's format
export function tiktokenAdapter(text, encoding) {
  // gpt-tokenizer handles cl100k_base and p50k_base
  const tokens = encode(text, { model: encodingToModel(encoding) })

  // build token info with boundaries
  const result = []
  let pos = 0

  for (const token of tokens) {
    const decoded = decode([token])
    result.push({
      id: token,
      text: decoded,
      start: pos,
      end: pos + decoded.length,
    })
    pos += decoded.length
  }

  return result
}

function encodingToModel(enc) {
  // map encoding names to model names that gpt-tokenizer understands
  const map = {
    'cl100k_base': 'gpt-4',
    'p50k_base': 'text-davinci-003',
    'p50k_edit': 'text-davinci-edit-001',
  }
  return map[enc] || 'gpt-4'
}
