# Same tasks, 11 models

10 tasks with known answers, half in English, half in Bulgarian. One attempt, temperature 0, 2000 tokens. Stopped early: neuron limit

| Model | Correct | English | Bulgarian | No answer | Failed calls | Avg seconds |
|---|---|---|---|---|---|---|
| Inkling 2 Small · Thinking Machines | 10/10 | 5 | 5 | 0 | 0 | 1.2 |
| GPT-OSS 20B · OpenAI | 10/10 | 5 | 5 | 0 | 0 | 1.3 |
| BgGPT 4 31B · INSAIT | 10/10 | 5 | 5 | 0 | 0 | 4.0 |
| GPT-OSS 120B · OpenAI | 10/10 | 5 | 5 | 0 | 0 | 4.4 |
| Qwen3.8 27B · Alibaba | 10/10 | 5 | 5 | 0 | 0 | 10.9 |
| Gemma 4 26B · Google | 10/10 | 5 | 5 | 0 | 0 | 12.6 |
| Llama 4 Scout · Meta | 9/10 | 5 | 4 | 0 | 0 | 9.8 |
| Mistral Small 3.1 · Mistral | 8/10 | 5 | 3 | 0 | 0 | 5.9 |
| Llama 3.3 70B · Meta | 7/10 | 4 | 3 | 0 | 0 | 4.0 |
| Granite 4 Micro · IBM | 6/10 | 4 | 2 | 0 | 0 | 12.2 |
| GLM 4.7 Flash · Zhipu AI | 5/10 | 3 | 2 | 0 | 0 | 2.4 |
