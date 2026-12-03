export const BG_IMAGE_1 = '/bg1.png';
export const BG_IMAGE_2 = '/gpttt_aligned_to_bg1.png';
export const VIDEO_SRC = '/glitch_video.mp4';

export interface ScrollBeat {
  id: string;
  tag: string;
  headline: string;
  subtext: string;
  metric?: string;
}

export const SCROLL_BEATS: ScrollBeat[] = [
  {
    id: 'beat-1',
    tag: 'SYSTEM 01 / VOICE & N8N',
    headline: 'INSTANT AI VOICE CALL QUALIFICATION',
    subtext: 'Form submitted → AI voice agent calls within 15 seconds, qualifies requirements, and books directly into your calendar.',
    metric: '< 15S RESPONSE TIME'
  },
  {
    id: 'beat-2',
    tag: 'SYSTEM 02 / WHATSAPP & GEMINI',
    headline: 'AUTONOMOUS WHATSAPP AI BOTS',
    subtext: 'Custom Gemini-powered conversational agents handling customer replies, appointment booking, follow-ups & rehab tracking.',
    metric: 'SAVED 25+ HOURS / WEEK'
  },
  {
    id: 'beat-3',
    tag: 'SYSTEM 03 / AI AD CREATIVES',
    headline: 'PROGRAMMATIC AD GENERATION',
    subtext: 'High-converting generative video hooks, AI UGC avatars, and algorithmic A/B testing multiplying ROAS across Meta & Google.',
    metric: '4.8X AVERAGE ROAS'
  },
  {
    id: 'beat-4',
    tag: 'SYSTEM 04 / 3D ARCHITECTURE',
    headline: '3D WEBSITES & CONVERSION FUNNELS',
    subtext: 'Sub-100ms loading digital platforms with interactive 3D shaders, custom AI model integration, and automated lead capture.',
    metric: '99/100 SPEED SCORE'
  }
];

export interface ClientProject {
  id: string;
  code: string;
  title: string;
  category: string;
  badge: string;
  description: string;
  impact: string;
  tech: string[];
  loomUrl?: string;
  liveUrl?: string;
}

export const PROVEN_PROJECTS: ClientProject[] = [
  {
    id: 'voice-agent',
    code: 'PROJ-01',
    title: 'Instant AI Voice Calling & Lead Qualification Agent',
    category: 'N8N & VOICE AI',
    badge: 'LIVE DEMO AVAILABLE',
    description:
      'Eliminated delayed lead follow-ups. When a prospect fills out an intake form, our AI voice agent calls them immediately, asks qualifying questions, checks budget/timing, and writes verified data directly to the CRM.',
    impact: '< 15s Lead Response & 3.2x Booking Rate',
    tech: ['n8n Workflows', 'Voice AI Calling', 'CRM Webhooks', 'Cal.com API'],
    loomUrl: 'https://www.loom.com/share/47b08a0a53694282ad654be27a5f19d2'
  },
  {
    id: 'whatsapp-bot',
    code: 'PROJ-02',
    title: 'WhatsApp + Gemini AI Autonomous Support & Tracking',
    category: 'CONVERSATIONAL AI',
    badge: '25+ HRS/WK SAVED',
    description:
      'Engineered a 24/7 intelligent WhatsApp bot using Google Gemini and ManyChat/n8n. Handles inbound FAQ, automated client check-ins, appointment scheduling, and rehab/coaching tracking without human intervention.',
    impact: 'Saved 25+ hours per week for business owners',
    tech: ['WhatsApp Business API', 'Google Gemini AI', 'ManyChat', 'n8n'],
    loomUrl: 'https://www.loom.com/share/c5fc5c486a134d72af663ef8fb952a80'
  },
  {
    id: 'annoteiq',
    code: 'PROJ-03',
    title: 'AnnoteIQ – AI Annotation Quality Scoring Platform',
    category: 'WEB APP & ML TOOL',
    badge: 'LIVE PRODUCT',
    description:
      'Autonomous ML evaluation web application that ingests CSV annotation batches, auto-scores annotator accuracy, and flags bad labels in ~3 seconds with zero manual configuration.',
    impact: '3-Second Instant Label Audits',
    tech: ['Next.js / React', 'Vercel Edge', 'Data Analytics', 'AI QA Engine'],
    liveUrl: 'https://annoteiq.vercel.app/landing.html',
    loomUrl: 'https://www.loom.com/share/9b12534172784744b90b3f0d4c5cd817'
  },
  {
    id: 'news-digest',
    code: 'PROJ-04',
    title: 'Automated 25-Feed AI Intelligence Digest Engine',
    category: 'PIPELINE ARCHITECTURE',
    badge: 'ZERO RATE LIMITS',
    description:
      'Scrapes 25 distinct global AI RSS feeds daily, aggregates and deduplicates them using custom JavaScript algorithms, and synthesizes executive digests using Groq with zero rate-limit interruptions.',
    impact: 'Automated Daily Industry Intelligence',
    tech: ['n8n Engine', 'Groq Fast LLM', 'RSS Aggregators', 'JavaScript Payloads']
  },
  {
    id: 'wiseman',
    code: 'PROJ-05',
    title: 'Wiseman – Razor-Sharp AI Stoic & Execution Mentor',
    category: 'AI PERSONA & MENTORSHIP',
    badge: 'LIVE DEMO',
    description:
      'Intellectually sharp AI mentor engineered with diagnostic quote routing across Marcus Aurelius, Alex Hormozi, and Chris Williamson. Cuts through excuses with a structured three-part response—The Slap, The Anchor, and The Fix—grounded in verified principles and strict guardrails.',
    impact: 'Zero-Fluff Diagnostic AI Mentor',
    tech: ['Diagnostic Quote Routing', 'Stoic & Biz Frameworks', 'Vercel Edge', 'TypeScript'],
    liveUrl: 'https://wiseman-bot.vercel.app/'
  }
];
