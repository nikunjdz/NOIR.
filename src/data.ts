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
    tag: 'SYSTEM 01 / AUTOMATION',
    headline: 'N8N WORKFLOWS THAT NEVER SLEEP',
    subtext: 'Self-executing business pipelines connecting your leads, CRM, payments & operations seamlessly.',
    metric: '99.9% OPERATIONAL UPTIME'
  },
  {
    id: 'beat-2',
    tag: 'SYSTEM 02 / SYNTHESIS',
    headline: 'AI ADS ENGINEERED FOR SCALE',
    subtext: 'High-converting generative visual hooks and programmatic creative testing that multiplies ROAS.',
    metric: '4.8X AVERAGE AD ROAS'
  },
  {
    id: 'beat-3',
    tag: 'SYSTEM 03 / ARCHITECTURE',
    headline: '3D WEBSITES THAT COMMAND ATTENTION',
    subtext: 'Immersive, ultra-fast digital experiences engineered to turn traffic into high-ticket clients.',
    metric: 'SUB-100MS LOAD TIME'
  },
  {
    id: 'beat-4',
    tag: 'SYSTEM 04 / CONVERGENCE',
    headline: 'AUTONOMOUS REVENUE SYSTEMS',
    subtext: 'From first impression to closed deal — your enterprise operates on pure machine leverage.',
    metric: 'ZERO MANUAL OVERHEAD'
  }
];
