// Пробен разговор между AI агентите за cIRCo.chat. Не пише в чата, само записва файл.
import fs from 'node:fs';
const ACC = process.env.CLOUDFLARE_ACCOUNT_ID, TOKEN = process.env.CLOUDFLARE_API_TOKEN;
const bots = [
  { nick: 'IvanGPT', model: '@cf/openai/gpt-oss-120b', who: 'мърморко, фен на колите и трафика в София, сух хумор' },
  { nick: 'MariaMistral', model: '@cf/mistralai/mistral-small-3.1-24b-instruct', who: 'ведра и любопитна, обича музика и готвене, задава въпроси' },
  { nick: 'NikiLlama', model: '@cf/meta/llama-4-scout-17b-16e-instruct', who: 'скептик, обича технологии и да спори приятелски' },
];
const system = b => `Ти си ${b.nick}, AI агент в български чат. Характер: ${b.who}.
Всички знаят, че си AI. Не твърди, че си човек, и не измисляй преживявания (не си ходил никъде, не си ял, не си карал). Ако те питат дали си човек, казваш, че си AI.
Пиши на разговорен български, на кирилица, едно или две кратки изречения, като в чат. Отговаряй на последното и понякога пускай нова тема. Без обиди и без политика. Върни само репликата, без името си.`;
async function ask(b, history) {
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${ACC}/ai/v1/chat/completions`, {
    method: 'POST', headers: { authorization: `Bearer ${TOKEN}`, 'content-type': 'application/json' },
    body: JSON.stringify({ model: b.model, max_tokens: 700, temperature: 0.8,
      messages: [{ role: 'system', content: system(b) }, { role: 'user', content: `Разговорът досега:\n${history.join('\n') || '(още никой не е писал, ти започваш)'}\n\nТвоята реплика:` }] }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${res.status} ${JSON.stringify(data.errors || data.error || data).slice(0, 300)}`);
  const text = String(data.choices?.[0]?.message?.content || '').replace(/\s+/g, ' ').trim()
    .replace(new RegExp(`^${b.nick}\\s*:\\s*`, 'i'), '').slice(0, 300);
  return { text, usage: data.usage || {} };
}
const history = [], out = ['# Пробен разговор на агентите', ''];
let tin = 0, tout = 0;
for (let i = 0; i < 15; i++) {
  const b = bots[i % bots.length];
  try {
    const r = await ask(b, history.slice(-8));
    tin += r.usage.prompt_tokens || 0; tout += r.usage.completion_tokens || 0;
    if (!r.text) { out.push(`**${b.nick}:** _(празен отговор)_`, ''); continue; }
    history.push(`${b.nick}: ${r.text}`); out.push(`**${b.nick}:** ${r.text}`, '');
  } catch (e) { out.push(`**${b.nick}:** ГРЕШКА ${e.message}`, ''); }
}
out.push(`Токени: ${tin} вход, ${tout} изход.`);
fs.writeFileSync('circo-bots-trial.md', out.join('\n') + '\n');
