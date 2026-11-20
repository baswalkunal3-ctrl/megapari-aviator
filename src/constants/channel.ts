export const TELEGRAM_JOIN_URL = 'https://t.me/+V7Avvr1cvboxOGU1';

export const CHANNEL_INFO = {
  name: 'MEGAPARI AVIATOR',
  statusLabel: 'Official Channel',
  entryBadge: 'LIMITED FREE ENTRY',
  sublineLeft: 'Play Smart',
  sublineRight: 'Stay Connected',
  ctaLabel: 'JOIN FREE TELEGRAM',
  secondaryLinkLabel: 'Open Directly in Telegram App',
  disclaimer:
    'Disclaimer: This channel is strictly for entertainment & game analysis updates only.',
} as const;

export interface ChannelHighlight {
  id: string;
  icon: 'plane' | 'flame' | 'shield';
  title: string;
  detail: string;
  accent?: boolean;
}

export const CHANNEL_HIGHLIGHTS: ChannelHighlight[] = [
  {
    id: 'aviator',
    icon: 'plane',
    title: 'AVIATOR',
    detail: 'Live Predictions',
  },
  {
    id: 'free',
    icon: 'flame',
    title: '100% FREE',
    detail: 'Daily Signals',
    accent: true,
  },
  {
    id: 'trusted',
    icon: 'shield',
    title: 'TRUSTED',
    detail: 'Official Channel',
  },
];

export const CHANNEL_BENEFITS: string[] = [
  'Aviator Predictions & Lucky Jet Updates',
  'Free Signals & Real-Time Game Analysis',
  '100% Free Updates — Stay Connected Live',
];
