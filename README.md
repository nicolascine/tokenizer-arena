# tokenizer-arena

compare how different LLM tokenizers break down the same text, side by side.

built this while trying to understand why gpt-4 and gpt-3.5 tokenize differently and how that affects costs. turns out the difference is bigger than I thought, especially for non-english text.

### run it

```
npm install
npm run dev
```

open localhost:5173, paste text, see tokens.

### supported tokenizers

- cl100k_base (GPT-4)
- p50k_base (GPT-3.5)
- simple BPE (educational, byte-level)

the simple BPE is my own implementation just to understand the algorithm. it's not useful for real tokenization but helps visualize how byte-pair encoding works at a basic level.

### interesting findings

- spanish text uses ~30% more tokens than english on cl100k
- code is surprisingly efficient to tokenize
- JSON structure tokens are "expensive" - all those braces and colons add up
- mixed language text is the worst case for most tokenizers

### stack

vanilla JS + vite. no framework, no build complexity. just a textarea and some DOM manipulation.
