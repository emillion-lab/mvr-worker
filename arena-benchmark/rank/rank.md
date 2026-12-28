# Same tasks, 11 models

14 tasks with known answers, half in English, half in Bulgarian. One attempt, temperature 0, 2000 tokens. Stopped early: neuron limit

| Model | Correct | English | Bulgarian | No answer | Failed calls | Avg seconds |
|---|---|---|---|---|---|---|
| Inkling 2 Small · Thinking Machines | 14/14 | 7 | 7 | 0 | 0 | 1.6 |
| GPT-OSS 120B · OpenAI | 14/14 | 7 | 7 | 0 | 0 | 5.2 |
| Gemma 4 26B · Google | 14/14 | 7 | 7 | 0 | 0 | 12.4 |
| Qwen3.8 27B · Alibaba | 13/14 | 6 | 7 | 1 | 0 | 16.1 |
| BgGPT 4 31B · INSAIT | 12/14 | 6 | 6 | 2 | 0 | 4.9 |
| GPT-OSS 20B · OpenAI | 11/14 | 5 | 6 | 2 | 0 | 1.5 |
| Llama 4 Scout · Meta | 11/14 | 6 | 5 | 0 | 0 | 14.7 |
| Mistral Small 3.1 · Mistral | 10/14 | 6 | 4 | 0 | 0 | 6.3 |
| Llama 3.3 70B · Meta | 8/14 | 4 | 4 | 0 | 0 | 4.5 |
| Granite 4 Micro · IBM | 8/14 | 5 | 3 | 0 | 0 | 11.5 |
| GLM 4.7 Flash · Zhipu AI | 7/14 | 4 | 3 | 0 | 0 | 3.7 |
