# tokenizer-arena

Interactive comparison tool for LLM tokenizers. Paste text, see how different tokenizers break it down.

Built this because I kept wondering why GPT-4 and GPT-3.5 tokenize the same text differently, and how that affects token counts (and costs).

## What it does

- Side-by-side tokenization comparison
- Color-coded token boundaries
- Token count & compression stats
- Preset examples for common scenarios (code, multilingual, prose)

## Tokenizers supported

- GPT-4 (cl100k_base)
- GPT-3.5 (p50k_base)
- Simple BPE (educational implementation)

## Run it

```bash
npm install
npm run dev
```

## How it works

Each tokenizer is wrapped in an adapter pattern so adding new ones is straightforward. The comparison view renders tokens as colored spans - overlapping boundaries get highlighted differently.

The simple BPE implementation is there for educational purposes. It's a basic byte-pair encoding that you can step through to understand the algorithm.

## TODO

- [ ] Add tokenizer for Llama models
- [ ] Export comparison as image
- [ ] Add byte-level view

## Tech

Vite + vanilla JS. No framework needed for this one.
