import type { MoodId } from '@/context/SalonContext'

export interface MoodDefinition {
  id: MoodId
  title: string
  subtitle: string
  description: string
  gradientCss: string
  accentColor: string
  textAccent: string
  /** Full-screen background image for the mood card */
  image?: string
}

export const MOODS: MoodDefinition[] = [
  {
    id: 'gala-evening',
    title: 'Gala Evening',
    subtitle: 'After Dark Opulence',
    description: 'For the woman who commands every room she enters.',
    gradientCss:
      'radial-gradient(ellipse at 30% 40%, rgba(24, 28, 52, 0.95) 0%, rgba(8, 8, 14, 1) 100%)',
    accentColor: 'rgba(180, 165, 140, 0.35)',
    textAccent: '#b4a58c',
    image: '/images/room-03-gala-evening.png',
  },
  {
    id: 'bridal-heritage',
    title: 'Bridal Heritage',
    subtitle: 'Timeless Devotion',
    description: 'Heirlooms crafted for the most sacred of moments.',
    gradientCss:
      'radial-gradient(ellipse at 60% 30%, rgba(50, 42, 30, 0.9) 0%, rgba(18, 14, 10, 1) 100%)',
    accentColor: 'rgba(245, 235, 210, 0.3)',
    textAccent: '#e8d9b8',
    image: '/images/room-03-bridal-heritage.png',
  },
  {
    id: 'modern-minimal',
    title: 'Modern Minimal',
    subtitle: 'Quiet Confidence',
    description: 'Architecture in precious metal. Restraint as luxury.',
    gradientCss:
      'radial-gradient(ellipse at 50% 50%, rgba(40, 42, 46, 0.9) 0%, rgba(10, 10, 12, 1) 100%)',
    accentColor: 'rgba(160, 160, 165, 0.35)',
    textAccent: '#a0a0a5',
    image: '/images/room-03-modern-minimal.png',
  },
  {
    id: 'collectors-archive',
    title: "Collector's Archive",
    subtitle: 'Provenance & Rarity',
    description: 'Pieces with histories. Jewels with names.',
    gradientCss:
      'radial-gradient(ellipse at 40% 60%, rgba(55, 38, 18, 0.9) 0%, rgba(10, 8, 6, 1) 100%)',
    accentColor: 'rgba(180, 140, 80, 0.3)',
    textAccent: '#b48c50',
    image: '/images/room-03-collectors-archive.png',
  },
]

export const MOOD_LABELS: Record<MoodId, string> = {
  'gala-evening':      'Gala Evening',
  'bridal-heritage':   'Bridal Heritage',
  'modern-minimal':    'Modern Minimal',
  'collectors-archive':"Collector's Archive",
}
