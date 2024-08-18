// simple byte-pair encoding for educational purposes
// this is a basic implementation - not production grade

const VOCAB_SIZE = 256 + 50 // base bytes + learned merges

export function simpleBPE(text) {
  // convert to bytes
  let bytes = Array.from(new TextEncoder().encode(text))

  // apply merges (simplified - in reality you'd load a trained merge table)
  // for demo purposes we just show byte-level tokenization
  const tokens = bytes.map((b, i) => ({
    id: b,
    text: String.fromCharCode(b),
    start: i,
    end: i + 1,
  }))

  return tokens
}

// helper to visualize merge steps
export function bpeSteps(text) {
  const bytes = Array.from(new TextEncoder().encode(text))
  const steps = [bytes.slice()]

  // would do actual pair counting and merging here
  // skipping for now - this is mostly for the educational view

  return steps
}
