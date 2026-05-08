export type Plan = {
  name: string
  pricePerSeat: number
  minSeats?: number
  features: string[]
}

export type Tool = {
  id: string
  name: string
  category: 'coding' | 'writing' | 'general' | 'api'
  plans: Plan[]
  pricingUrl: string
  pricingVerified: string // date verified
}

export const TOOLS: Tool[] = [
  {
    id: 'cursor',
    name: 'Cursor',
    category: 'coding',
    pricingUrl: 'https://cursor.sh/pricing',
    pricingVerified: '2025-05-08',
    plans: [
      { name: 'Hobby', pricePerSeat: 0, features: ['2000 completions/mo', 'limited fast requests'] },
      { name: 'Pro', pricePerSeat: 20, features: ['unlimited completions', '500 fast requests'] },
      { name: 'Business', pricePerSeat: 40, features: ['everything in Pro', 'admin dashboard', 'SSO'] },
    ],
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    category: 'coding',
    pricingUrl: 'https://github.com/features/copilot#pricing',
    pricingVerified: '2025-05-08',
    plans: [
      { name: 'Individual', pricePerSeat: 10, features: ['code completion', 'chat'] },
      { name: 'Business', pricePerSeat: 19, features: ['org management', 'audit logs'] },
      { name: 'Enterprise', pricePerSeat: 39, features: ['fine-tuned models', 'enterprise security'] },
    ],
  },
  {
    id: 'claude',
    name: 'Claude',
    category: 'general',
    pricingUrl: 'https://www.anthropic.com/pricing',
    pricingVerified: '2025-05-08',
    plans: [
      { name: 'Free', pricePerSeat: 0, features: ['limited messages'] },
      { name: 'Pro', pricePerSeat: 20, features: ['5x more usage', 'priority access'] },
      { name: 'Max', pricePerSeat: 100, features: ['20x more usage vs Pro'] },
      { name: 'Team', pricePerSeat: 25, minSeats: 5, features: ['higher limits', 'admin console'] },
      { name: 'Enterprise', pricePerSeat: 0, features: ['custom pricing', 'SSO', 'dedicated support'] },
    ],
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'general',
    pricingUrl: 'https://openai.com/chatgpt/pricing',
    pricingVerified: '2025-05-08',
    plans: [
      { name: 'Free', pricePerSeat: 0, features: ['GPT-4o mini', 'limited GPT-4o'] },
      { name: 'Plus', pricePerSeat: 20, features: ['GPT-4o', 'DALL·E', 'Advanced Data Analysis'] },
      { name: 'Team', pricePerSeat: 25, minSeats: 2, features: ['higher limits', 'admin workspace'] },
      { name: 'Enterprise', pricePerSeat: 0, features: ['custom pricing', 'SSO', 'unlimited'] },
    ],
  },
  {
    id: 'anthropic-api',
    name: 'Anthropic API',
    category: 'api',
    pricingUrl: 'https://www.anthropic.com/pricing#api',
    pricingVerified: '2025-05-08',
    plans: [
      { name: 'API (pay-as-you-go)', pricePerSeat: 0, features: ['Haiku $0.80/MTok in', 'Sonnet $3/MTok in', 'Opus $15/MTok in'] },
    ],
  },
  {
    id: 'openai-api',
    name: 'OpenAI API',
    category: 'api',
    pricingUrl: 'https://openai.com/api/pricing',
    pricingVerified: '2025-05-08',
    plans: [
      { name: 'API (pay-as-you-go)', pricePerSeat: 0, features: ['GPT-4o $2.50/MTok in', 'GPT-4o mini $0.15/MTok in'] },
    ],
  },
  {
    id: 'gemini',
    name: 'Gemini',
    category: 'general',
    pricingUrl: 'https://one.google.com/about/plans',
    pricingVerified: '2025-05-08',
    plans: [
      { name: 'Free', pricePerSeat: 0, features: ['Gemini 1.5 Flash', 'limited Gemini Advanced'] },
      { name: 'Google One AI Premium', pricePerSeat: 19.99, features: ['Gemini Advanced', '2TB storage'] },
    ],
  },
  {
    id: 'windsurf',
    name: 'Windsurf',
    category: 'coding',
    pricingUrl: 'https://windsurf.com/pricing',
    pricingVerified: '2025-05-08',
    plans: [
      { name: 'Free', pricePerSeat: 0, features: ['limited credits'] },
      { name: 'Pro', pricePerSeat: 15, features: ['unlimited completions', '500 AI credits/mo'] },
      { name: 'Teams', pricePerSeat: 35, features: ['admin dashboard', 'shared credits'] },
    ],
  },
]