// The tools strips on /digital-marketing and /ai-technology (components/Tools.jsx).
// Names are brands, the same in both languages. The logos live in public/tools,
// one colour (#171510) and cropped to the drawing. Sources: Simple Icons, except
// Remotion (remotion-dev/brand, its solid shape), HyperFrames and HeyGen
// (heygen-com/hyperframes), and Pipedrive, Higgsfield, ActiveCampaign and Muse
// (their own websites; Muse is Meta's, muse.ai). Codex and ChatGPT use the logo of their company, OpenAI.
// `w` and `h` are the size in px on desktop, set so that wide and tall logos
// look the same size.
export const TOOLS = {
  'ActiveCampaign': { logo: 'activecampaign', w: 19, h: 28 },
  'ChatGPT': { logo: 'openai', w: 28, h: 28 },
  'Claude': { logo: 'claude', w: 28, h: 28 },
  'Claude Code': { logo: 'claude-code', w: 35, h: 22 },
  'Codex': { logo: 'openai', w: 28, h: 28 },
  'ElevenLabs': { logo: 'elevenlabs', w: 17, h: 28 },
  'GitHub': { logo: 'github', w: 29, h: 28 },
  'Google': { logo: 'google', w: 27, h: 28 },
  'Google Ads': { logo: 'google-ads', w: 30, h: 27 },
  'Google Analytics': { logo: 'google-analytics', w: 25, h: 28 },
  'Google Sheets': { logo: 'google-sheets', w: 20, h: 28 },
  'HeyGen': { logo: 'heygen', w: 29, h: 28 },
  'Higgsfield': { logo: 'higgsfield', w: 29, h: 27 },
  'HubSpot': { logo: 'hubspot', w: 27, h: 28 },
  'HyperFrames': { logo: 'hyperframes', w: 37, h: 21 },
  'Instagram': { logo: 'instagram', w: 28, h: 28 },
  'LinkedIn': { logo: 'linkedin', w: 28, h: 28 },
  'LinkedIn Ads': { logo: 'linkedin', w: 28, h: 28 },
  'Make': { logo: 'make', w: 34, h: 24 },
  'Meta Ads': { logo: 'meta', w: 35, h: 23 },
  'Muse': { logo: 'muse', w: 34, h: 23 },
  'n8n': { logo: 'n8n', w: 50, h: 20 },
  'Netlify': { logo: 'netlify', w: 28, h: 28 },
  'Next.js': { logo: 'nextjs', w: 28, h: 28 },
  'Notion': { logo: 'notion', w: 27, h: 28 },
  'Pipedrive': { logo: 'pipedrive', w: 28, h: 28 },
  'Remotion': { logo: 'remotion', w: 27, h: 28 },
  'Salesforce': { logo: 'salesforce', w: 33, h: 23 },
  'Search Console': { logo: 'search-console', w: 30, h: 27 },
  'Slack': { logo: 'slack', w: 28, h: 28 },
  'Supabase': { logo: 'supabase', w: 27, h: 28 },
  'Tag Manager': { logo: 'tag-manager', w: 28, h: 28 },
  'TikTok Ads': { logo: 'tiktok', w: 24, h: 28 },
  'Vercel': { logo: 'vercel', w: 30, h: 26 },
  'WhatsApp': { logo: 'whatsapp', w: 28, h: 28 },
  'YouTube Ads': { logo: 'youtube', w: 34, h: 24 },
  'Zoho CRM': { logo: 'zoho', w: 47, h: 20 },
}

// One entry per row. `width` is what one list measures on desktop (px, gaps
// included): the CSS divides it by the speed to get the loop's duration, so
// every row keeps its speed whatever its length. Measure again if a row changes.
export const MARKETING_TOOLS = [
  {
    width: 2290,
    names: ['Meta Ads', 'Google Ads', 'LinkedIn', 'Google Analytics', 'ChatGPT', 'HubSpot', 'WhatsApp', 'YouTube Ads', 'Claude', 'Salesforce', 'Search Console'],
  },
  {
    width: 2225,
    names: ['TikTok Ads', 'Instagram', 'Google', 'Pipedrive', 'Muse', 'LinkedIn Ads', 'Tag Manager', 'Slack', 'Zoho CRM', 'Claude Code', 'ActiveCampaign'],
  },
]

export const TECHNOLOGY_TOOLS = [
  {
    width: 2198,
    names: ['n8n', 'Claude', 'HubSpot', 'Higgsfield', 'Notion', 'HeyGen', 'Remotion', 'WhatsApp', 'Supabase', 'Codex', 'Google Sheets', 'Netlify'],
  },
  {
    width: 2355,
    names: ['Make', 'ElevenLabs', 'Pipedrive', 'Muse', 'Claude Code', 'GitHub', 'HyperFrames', 'Next.js', 'ChatGPT', 'Google Analytics', 'Vercel', 'Tag Manager'],
  },
]
