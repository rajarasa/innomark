export interface PainPoint {
  id: string;
  number: string;
  text: string;
  highlight?: string;
}

export interface FrameworkStage {
  id: string;
  title: string;
  subtitle: string;
}

export interface WhyPillar {
  id: string;
  title: string;
  description: string;
  icon: 'handshake' | 'lightbulb' | 'rocket';
}

export const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Framework', href: '#framework' },
  { label: 'Work', href: '#why' },
  { label: 'Contact', href: '#contact' },
];

export const MANIFESTO_TEXT =
  "Most brands piece together a different partner for every stage of growth: a creative studio here, a media buyer there, a market-entry advisor somewhere else. InnoMark exists so you don't have to. One partner, embedded across the full lifecycle of your business.";

export const PAIN_POINTS: PainPoint[] = [
  {
    id: '01',
    number: '01',
    text: "Your brand identity doesn't match how the market actually perceives you",
    highlight: 'brand identity',
  },
  {
    id: '02',
    number: '02',
    text: "You're ready to enter or expand beyond the Middle East, but don't have boots on the ground.",
    highlight: 'Middle East',
  },
  {
    id: '03',
    number: '03',
    text: "You're managing five different vendors for work that should be one conversation",
    highlight: 'five different vendors',
  },
  {
    id: '04',
    number: '04',
    text: "Your go-to-market plan looks great on paper, but nobody's executing it",
    highlight: 'executing it',
  },
  {
    id: '05',
    number: '05',
    text: "You've outgrown your current partner, but a big agency feels like overkill",
    highlight: 'big agency',
  },
];

export const FRAMEWORK_STAGES: FrameworkStage[] = [
  {
    id: 'discover',
    title: 'Discover',
    subtitle: 'Know exactly where you stand before you build anything',
  },
  {
    id: 'build',
    title: 'Build',
    subtitle: 'Shape a brand identity and strategy built to last',
  },
  {
    id: 'reach',
    title: 'Reach',
    subtitle: 'Put your message in front of the right MENA audiences',
  },
  {
    id: 'launch',
    title: 'Launch',
    subtitle: 'Go to market with precision and local execution',
  },
  {
    id: 'expand',
    title: 'Expand',
    subtitle: 'Scale across India, Africa, and new regional markets',
  },
  {
    id: 'exit',
    title: 'Exit',
    subtitle: 'Position your brand for long-term value — coming soon',
  },
];

export const WHY_PILLARS: WhyPillar[] = [
  {
    id: 'one-partner',
    title: 'One partner, every stage',
    description:
      'Most brands assemble a different vendor for every new challenge. We work across the full lifecycle — brand, media, market entry, and beyond — so you never have to start a relationship from zero.',
    icon: 'handshake',
  },
  {
    id: 'execution',
    title: 'Execution, not just strategy',
    description:
      "A plan is only valuable once it's running. We stay in the room from first concept through launch and beyond, building the work ourselves rather than handing off a deck.",
    icon: 'lightbulb',
  },
  {
    id: 'regional-depth',
    title: 'Regional depth, local execution',
    description:
      'Reaching MENA takes more than a media plan from abroad. Our on-the-ground partner network turns strategy into real distribution, real relationships, and real market access.',
    icon: 'rocket',
  },
];

export const FOOTER_EXPLORE = [
  { label: 'About', href: '#about' },
  { label: 'The Next Stage', href: '#framework' },
  { label: 'Framework', href: '#framework' },
  { label: 'Work', href: '#why' },
  { label: 'Contact', href: '#contact' },
];

export const FOOTER_STAGES = [
  'Discover',
  'Build',
  'Reach',
  'Launch',
  'Expand',
  'Exit — coming soon',
];
