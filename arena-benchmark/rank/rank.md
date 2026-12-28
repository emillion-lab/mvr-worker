# Same tasks, 11 models

20 tasks with known answers, half in English, half in Bulgarian. One attempt, temperature 0, 2000 tokens.

| Model | Correct | English | Bulgarian | No answer | Failed calls | Avg seconds |
|---|---|---|---|---|---|---|
| Inkling 2 Small · Thinking Machines | 20/20 | 10 | 10 | 0 | 0 | 1.5 |
| GPT-OSS 120B · OpenAI | 20/20 | 10 | 10 | 0 | 0 | 4.2 |
| Gemma 4 26B · Google | 20/20 | 10 | 10 | 0 | 0 | 10.2 |
| Qwen3.8 27B · Alibaba | 19/20 | 9 | 10 | 1 | 0 | 13.5 |
| BgGPT 4 31B · INSAIT | 18/20 | 9 | 9 | 2 | 0 | 4.2 |
| GPT-OSS 20B · OpenAI | 16/20 | 7 | 9 | 3 | 0 | 1.2 |
| Llama 4 Scout · Meta | 16/20 | 8 | 8 | 0 | 0 | 14.3 |
| Mistral Small 3.1 · Mistral | 14/20 | 8 | 6 | 0 | 0 | 5.5 |
| Llama 3.3 70B · Meta | 12/20 | 6 | 6 | 0 | 0 | 4.3 |
| Granite 4 Micro · IBM | 11/20 | 7 | 4 | 0 | 0 | 10.4 |
| GLM 4.7 Flash · Zhipu AI | 9/20 | 5 | 4 | 0 | 0 | 3.0 |
