/**
 * The app's sections. Each one is drawn on the home screen as a matchbox label
 * in its own ink. Add a new section here and it appears on the home screen;
 * until it has its own route file in src/app/, it opens the "Yakında" screen.
 */

type Ink = { background: string; foreground: string };

export type Feature = {
  id: string;
  title: string;
  description: string;
  /** 'full' spans both columns, 'half' takes one. */
  span: 'full' | 'half';
  height: number;
  ink: { light: Ink; dark: Ink };
  /** Optional live line printed in the label's corner (real data only). */
  info?: () => string;
};

const paper = '#FAF7F0';
const ink = '#1C1A17';

export const Features: Feature[] = [
  {
    id: 'takvim',
    title: 'Takvim',
    description: 'Günlerini, etkinliklerini ve planlarını burada tutacaksın.',
    span: 'full',
    height: 168,
    ink: {
      light: { background: '#1E6F6A', foreground: paper },
      dark: { background: '#1E6F6A', foreground: paper },
    },
    info: () =>
      new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' }),
  },
  {
    id: 'oyunlar',
    title: 'Oyunlar',
    description: 'Kısa molalar için küçük oyunlar burada olacak.',
    span: 'half',
    height: 150,
    ink: {
      light: { background: '#E5A11C', foreground: ink },
      dark: { background: '#E5A11C', foreground: ink },
    },
  },
  {
    id: 'notlar',
    title: 'Notlar',
    description: 'Aklına gelenleri ve yapılacakları buraya yazacaksın.',
    span: 'half',
    height: 150,
    ink: {
      light: { background: ink, foreground: paper },
      dark: { background: paper, foreground: ink },
    },
  },
  {
    id: 'hava-durumu',
    title: 'Hava durumu',
    description: 'Günün havasını buradan göreceksin.',
    span: 'full',
    height: 112,
    ink: {
      light: { background: '#2F5FA8', foreground: paper },
      dark: { background: '#2F5FA8', foreground: paper },
    },
  },
];

export function findFeature(id: string | undefined) {
  return Features.find((feature) => feature.id === id);
}
