export const meta = {
  name: 'product-ideas',
  description: 'Research and rank Mom mode digital product ideas for small business owners',
  phases: [
    { title: 'Research' },
    { title: 'Ideas' },
    { title: 'Review' },
  ],
}

// Optional input, e.g. /product-ideas "for Thai food sellers" or "under 200 baht".
const focus = typeof args === 'string' && args.trim() ? `Extra focus from Reeya: ${args.trim()}.` : ''

const brand = `You are researching for Mom mode (@withmommode, withmommode.com), Reeya's brand.
Read CLAUDE.md in this repo for the brand, audience and rules.
Mom mode helps busy, low-tech small business owners save time on marketing, with simple marketing + AI tips.
Audience: Thai sellers (Thai-first) and English-speaking small business owners.
Products: prompt packs, templates, phone-friendly mini web apps. ${focus}`

phase('Research')
const angles = [
  { label: 'pain points', task: 'Find the marketing tasks small business owners (Thai sellers on Facebook, IG, TikTok Shop, Shopee, LINE, and English-speaking owners) say take too long or confuse them. Look at Thai seller groups/Pantip and English forums, Reddit, and comments. Quote the problem in a few words and note where you saw it.' },
  { label: 'what sells', task: 'Find digital products for small business marketing that sell well right now on Etsy, Gumroad, Payhip, and Thai marketplaces or seller pages: prompt packs, Canva templates, content calendars, AI tools. Note the format, price and what buyers praise or complain about in reviews.' },
  { label: 'AI + tools', task: 'Find what is new and useful in AI and social media tools for small businesses in the last few months (new features, algorithm changes) that a simple prompt pack or template could help people use.' },
  { label: 'seasons', task: 'List selling seasons and sales days in the next 6 months for Thai and global sellers (e.g. double-day sales, holidays, payday sales) that a time-saving product could be built around.' },
]
const research = await pipeline(angles, a =>
  agent(`${brand}\n\nResearch task: ${a.task}\nUse web search. Be specific and cite source URLs. Keep it under 500 words.`, { label: a.label }),
)

phase('Ideas')
const ideas = await agent(
  `${brand}\n\nHere is research from four angles:\n\n${research.filter(Boolean).join('\n\n---\n\n')}\n\n` +
  'Come up with 12 digital product ideas Reeya could make in under a week each. Each must save the buyer time and be easy for low-tech users.',
  {
    label: 'brainstorm',
    schema: {
      type: 'object',
      required: ['ideas'],
      properties: {
        ideas: {
          type: 'array',
          items: {
            type: 'object',
            required: ['name', 'nameTh', 'who', 'problem', 'format', 'price', 'evidence'],
            properties: {
              name: { type: 'string' },
              nameTh: { type: 'string' },
              who: { type: 'string' },
              problem: { type: 'string' },
              format: { type: 'string' },
              price: { type: 'string' },
              evidence: { type: 'string' },
            },
          },
        },
      },
    },
  },
)

phase('Review')
const reviews = await pipeline(ideas?.ideas ?? [], idea =>
  agent(
    `${brand}\n\nAct as a sceptical small business owner and a market checker. Judge this product idea:\n${JSON.stringify(idea)}\n\n` +
    'Search for real competition and demand. Score 1-5 each: demand, easy for low-tech users, saves time, fits Mom mode, quick to make. ' +
    'Say honestly if it is a weak idea. Reply in under 150 words, ending with a line "TOTAL: <sum>/25".',
    { label: idea.name },
  ),
)

const report = await agent(
  `${brand}\n\nIdeas and reviews:\n\n` +
  (ideas?.ideas ?? []).map((idea, i) => `${JSON.stringify(idea)}\nREVIEW: ${reviews[i] ?? 'no review'}`).join('\n\n') +
  '\n\nWrite Reeya a short ranked report of the TOP 5 ideas (best first). For each: English and Thai name, who it is for, ' +
  'the problem, format, suggested price in baht and USD, score, and one line on why it can sell (with a source link). ' +
  'Then list the ideas you dropped in one line each. Plain, simple words; she reads on her phone.',
  { label: 'final report' },
)

return report
