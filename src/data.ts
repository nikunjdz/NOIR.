export const BG_IMAGE_1 = '/bg1.png';
export const BG_IMAGE_2 = '/gpttt_aligned_to_bg1.png';
export const VIDEO_SRC = '/glitch_video.mp4';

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
  loomLabel?: string;
  liveUrl?: string;
  liveLabel?: string;
}

export const WORKFLOW_DEMOS: ClientProject[] = [
  {
    id: 'voice-agent',
    code: 'DEMO 01',
    title: 'AI voice enquiry follow-up demo',
    category: 'ENQUIRY FOLLOW-UP',
    badge: 'SELF-BUILT DEMO',
    description:
      'A self-built example exploring form-triggered AI calls, qualifying questions and CRM updates. Watch the walkthrough to see the intended flow. Any business deployment needs agreed call consent, approved scripts and a human fallback.',
    impact: 'Demo only · no client performance results claimed',
    tech: ['n8n', 'Voice AI', 'CRM integration', 'Calendar integration'],
    loomUrl: 'https://www.loom.com/share/47b08a0a53694282ad654be27a5f19d2',
    loomLabel: 'Watch demo',
  },
  {
    id: 'whatsapp-bot',
    code: 'DEMO 02',
    title: 'WhatsApp FAQ assistant demo',
    category: 'CUSTOMER QUESTIONS',
    badge: 'SELF-BUILT DEMO',
    description:
      'A self-built conversational workflow using WhatsApp and Gemini. The walkthrough explores repeat questions and request handling. A paid version would need your approved knowledge, clear limits and an agreed route to a person.',
    impact: 'Demo only · time savings have not been established',
    tech: ['WhatsApp', 'Gemini', 'ManyChat', 'n8n'],
    loomUrl: 'https://www.loom.com/share/c5fc5c486a134d72af663ef8fb952a80',
    loomLabel: 'Watch demo',
  },
  {
    id: 'news-digest',
    code: 'DEMO 04',
    title: 'Automated AI news digest workflow',
    category: 'RESEARCH DIGEST',
    badge: 'SELF-BUILT WORKFLOW',
    description:
      'A self-built workflow for collecting RSS updates, removing duplicates and drafting an AI-assisted digest. It demonstrates a reporting pattern that can be adapted to agreed business sources. Source access, schedules and provider limits need checking for each setup.',
    impact: 'Self-built example · summaries need review',
    tech: ['n8n', 'RSS', 'JavaScript', 'AI summaries'],
  },
];

export const OTHER_TOOLS_EXPERIMENTS: ClientProject[] = [
  {
    id: 'annoteiq',
    code: 'DEMO 03',
    title: 'AnnoteIQ — annotation review tool',
    category: 'DATA REVIEW TOOL',
    badge: 'SELF-BUILT TOOL',
    description:
      'A self-built web tool exploring CSV-based annotation review and quality checks. This is an example of a custom internal tool, not evidence of independent scoring accuracy or a client outcome.',
    impact: 'Self-built example · evaluate outputs before relying on them',
    tech: ['Next.js', 'React', 'Vercel', 'Data review'],
    loomUrl: 'https://www.loom.com/share/9b12534172784744b90b3f0d4c5cd817',
    loomLabel: 'Watch walkthrough',
    liveUrl: 'https://annoteiq.vercel.app/landing.html',
    liveLabel: 'Open tool',
  },
  {
    id: 'wiseman',
    code: 'EXPERIMENT 05',
    title: 'Wiseman — conversational AI experiment',
    category: 'AI CONVERSATION',
    badge: 'SELF-BUILT EXPERIMENT',
    description:
      'A self-built experiment in structured AI responses and conversational tone. Included as a technical exploration, not a business case study or a source of professional advice.',
    impact: 'Personal experiment · not a client deployment',
    tech: ['Prompt design', 'Structured responses', 'Vercel', 'TypeScript'],
    liveUrl: 'https://wiseman-bot.vercel.app/',
    liveLabel: 'Open experiment',
  },
];

export const PROVEN_PROJECTS: ClientProject[] = [
  ...WORKFLOW_DEMOS,
  ...OTHER_TOOLS_EXPERIMENTS,
];
