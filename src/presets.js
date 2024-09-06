export const presets = [
  {
    label: 'English prose',
    text: 'The quick brown fox jumps over the lazy dog. This sentence contains every letter of the English alphabet, making it a useful test for tokenization patterns.',
  },
  {
    label: 'Code',
    text: `function fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}\n\nconsole.log(fibonacci(10));`,
  },
  {
    label: 'Multilingual',
    text: 'Hello world. Hola mundo. こんにちは世界. مرحبا بالعالم. Привет мир.',
  },
  {
    label: 'JSON',
    text: '{"name": "John", "age": 30, "scores": [95, 87, 92], "active": true}',
  },
  {
    label: 'Prompt template',
    text: 'You are a helpful assistant. Given the following context:\\n\\n{context}\\n\\nAnswer the question: {question}',
  },
]
