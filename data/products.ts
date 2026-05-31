import type { MoodId } from '@/context/SalonContext'

export interface ProductStory {
  inspiration: string
  materials: string
  craftsmanship: string
  provenance: string
  authenticity: string
  careGuide: string
  occasionStyling: string
}

export interface ProductData {
  id: string
  name: string
  poeticLine: string
  category: string
  metal: string
  stone: string
  imagePath: string
  videoPath: string
  /** CSS object-position — keeps the jewel clear of the right content panel */
  videoObjectPosition?: string
  featured: boolean
  moods: MoodId[]
  story: ProductStory
}

export const PRODUCTS: ProductData[] = [
  {
    id: 'lumiere-drops',
    name: 'Lumière Drops',
    poeticLine: 'Light, captured and held forever.',
    category: 'Earrings',
    metal: '18k White Gold',
    stone: 'D-colour, IF clarity Diamonds — 3.2ct total',
    imagePath: '/images/room-04-lumiere-ring.png',
    videoPath: '/videos/room-05-lumiere-drops.mp4',
    videoObjectPosition: '40% 50%',
    featured: true,
    moods: ['gala-evening', 'bridal-heritage'],
    story: {
      inspiration:
        'Drawn from the precise moment when a beam of light pierces a forest canopy at dusk — solitary, inevitable, perfectly suspended. Each drop was designed to hold that instant.',
      materials:
        'A matched pair of D-colour, internally flawless diamonds totalling 3.2 carats, set in hand-refined 18k white gold drops with individually shaped prongs.',
      craftsmanship:
        'Each drop is assembled by a single artisan over thirty-eight hours. The wire mechanism allows a natural pendulum motion — a deliberate choice to animate the stones with every movement.',
      provenance:
        'Origin-certified from the Jwaneng mine, Botswana. Full Kimberley Process documentation accompanies each pair.',
      authenticity:
        'Each earring bears the Maison Aurelle cipher and is registered as a matched pair in our permanent private ledger. Never to be separated.',
      careGuide:
        'Clean gently with warm distilled water and a soft natural-fibre brush. Store the pair together in the provided silk-lined case. Annual inspection recommended.',
      occasionStyling:
        'Against bare skin at a gala, they speak everything. Against a bridal veil, they become the memory that outlasts the ceremony.',
    },
  },
  {
    id: 'nuit-collar',
    name: 'Nuit Collar',
    poeticLine: 'The weight of stars, made wearable.',
    category: 'Necklace',
    metal: '22k Yellow Gold',
    stone: 'Burmese Rubies, Old Mine Sapphires',
    imagePath: '/images/room-04-nuit-collar.png',
    videoPath: '/videos/room-05-nuit-collar.mp4',
    videoObjectPosition: '42% 50%',
    featured: false,
    moods: ['gala-evening', 'collectors-archive'],
    story: {
      inspiration:
        'Drawn from Byzantine collar fragments in the Maison archive, reimagined for the modern woman of consequence. The aquatic depth of the setting echoes the colour of old mine sapphires at the moment the lights are lowered.',
      materials:
        '22k yellow gold with hand-set Burmese rubies and old mine sapphires. Each stone selected over three years from a single private collection.',
      craftsmanship:
        'Seventeen master-hours per link. The clasp mechanism is a Maison Aurelle patent — invisible, silent, absolute.',
      provenance:
        'Rubies from a private Burmese collection, pre-1990. Sapphires from a single Sri Lankan parcel of exceptional pedigree.',
      authenticity:
        'Each ruby carries a GRS certification of Burmese origin. Sapphires certified by Gübelin. All documentation provided.',
      careGuide:
        'Store flat in the provided silk tray. Never expose to ultrasonic cleaners. The collar should be cleaned annually at the Maison.',
      occasionStyling:
        'For evenings that become memories. Worn against bare skin or over a high neckline — two entirely different statements.',
    },
  },
  {
    id: 'silence-bracelet',
    name: 'Silence Bracelet',
    poeticLine: 'Restraint, in its most expensive form.',
    category: 'Bracelet',
    metal: 'Platinum 950',
    stone: 'Pavé Diamonds — 4.8ct total',
    imagePath: '/images/room-04-silence-bracelet.png',
    videoPath: '/videos/room-05-silence-bracelet.mp4',
    videoObjectPosition: '42% 50%',
    featured: false,
    moods: ['modern-minimal', 'bridal-heritage'],
    story: {
      inspiration:
        'A study in negative space. Among the blossoms, what is removed defines what remains. The Silence is designed for women who require no announcement.',
      materials:
        'Solid platinum 950 with 4.8 carats of pavé-set diamonds graded E–F, VS, in a flush micro-pavé setting.',
      craftsmanship:
        'The setting technique was perfected by our Geneva atelier over twelve years of refinement. No prong breaks the surface.',
      provenance:
        'Platinum sourced from a certified responsible mine in Zimbabwe. Diamonds from a single Canadian parcel.',
      authenticity:
        'Serial number engraved on the inner clasp bar, registered in the Maison Aurelle permanent archive.',
      careGuide:
        'Polish with the provided chamois. The clasp is lifetime-guaranteed. Platinum develops a natural patina — this is intentional.',
      occasionStyling:
        'Morning meetings to evening premieres without change. That is the Silence philosophy.',
    },
  },
  {
    id: 'heritage-bracelet',
    name: 'Héritage Bracelet',
    poeticLine: 'Something borrowed, something eternal.',
    category: 'Bracelet',
    metal: '18k Rose Gold',
    stone: 'Colombian Emeralds, Rose-cut Diamonds',
    imagePath: '/images/room-04-heritage-drops.png',
    videoPath: '/videos/room-05-heritage-bracelet.mp4',
    videoObjectPosition: '43% 50%',
    featured: false,
    moods: ['bridal-heritage', 'collectors-archive'],
    story: {
      inspiration:
        'Adapted from a Maharani bridal set that passed through our archive in 1947 — a circle of vivid emeralds returned to life in a forest clearing, history reborn in natural light.',
      materials:
        '18k rose gold set with vivid Colombian emeralds and rose-cut diamonds in hand-engraved milgrain bezels.',
      craftsmanship:
        'The continuous band is formed from a single pour of rose gold. The setting allows each emerald to catch light independently as the wrist moves.',
      provenance:
        'Emeralds from the Muzo mine, Colombia. GRS certified "vivid green, minor clarity enhancement."',
      authenticity:
        'The bracelet bears the Maison cipher and is registered in our permanent archive. Certificate of authenticity enclosed.',
      careGuide:
        'Emeralds are oil-treated — avoid alcohol-based cleaners. Store in the provided humidity-controlled case.',
      occasionStyling:
        'For bridal wear, worn alone as a singular statement. For gala evenings, paired with the Nuit Collar for studied drama.',
    },
  },
  {
    id: 'archive-pendant',
    name: 'Archive Pendant',
    poeticLine: 'History you can hold.',
    category: 'Pendant',
    metal: 'Yellow Gold 20k',
    stone: 'Hand-chased intaglio — no stones',
    imagePath: '/images/room-04-archive-bangle.png',
    videoPath: '/videos/room-05-archive-pendant.mp4',
    videoObjectPosition: '44% 55%',
    featured: false,
    moods: ['collectors-archive', 'modern-minimal'],
    story: {
      inspiration:
        'Modelled after a Mughal ceremonial object from the Maison private collection, circa 1780. Found resting on moss and stone — returned to the earth that preceded its making.',
      materials:
        '20k yellow gold with a hand-chased floral intaglio across the full face — entirely without stones. The gold itself is the declaration.',
      craftsmanship:
        'The intaglio work is performed by a single engraver in Jaipur, the last practitioner of this specific technique. Each pendant requires nine days of uninterrupted work.',
      provenance:
        'The original object that inspired this piece is in the Maison archive. Clients may view it by appointment.',
      authenticity:
        'Limited to eight pieces per year. Each is individually numbered and documented in a private register.',
      careGuide:
        'Gold of this karat is softer — store separately. Clean with a dry natural-fibre cloth only. Never polish.',
      occasionStyling:
        'Worn alone against a bare neckline as a singular statement. The gold against stone-coloured cloth — nothing more is needed.',
    },
  },
  {
    id: 'ciel-pendant',
    name: 'Ciel Pendant',
    poeticLine: 'The sky on a chain.',
    category: 'Pendant',
    metal: 'Platinum 950',
    stone: 'Kashmir Sapphire — 2.1ct',
    imagePath: '/images/room-04-ciel-pendant.png',
    videoPath: '/videos/room-05-ciel-pendant.mp4',
    videoObjectPosition: '44% 48%',
    featured: false,
    moods: ['gala-evening', 'modern-minimal'],
    story: {
      inspiration:
        'One evening watching the last light leave a moonlit field. That precise shade of cornflower — between dusk and full dark — could not be replicated. It could only be captured.',
      materials:
        'A 2.1 carat Kashmir sapphire of cornflower blue, set in a minimal platinum 950 bezel on a hand-drawn platinum chain.',
      craftsmanship:
        'The bezel is designed to disappear — the eye sees only the stone. Achieving this required eleven prototype iterations.',
      provenance:
        'Kashmir sapphires have not been commercially mined since the 1920s. This stone originates from a private Geneva collection.',
      authenticity:
        'Gübelin certified "Kashmir origin, no indications of heating." The rarest certification in coloured gemstones.',
      careGuide:
        'Store the chain coiled in the provided silk roll. Do not wear in chlorinated water. Clean with distilled water only.',
      occasionStyling:
        'Against a white linen shirt, it is the entire outfit. Against evening black, it becomes the room.',
    },
  },
]

export const STORY_SECTIONS: Array<{ key: keyof ProductStory; label: string }> = [
  { key: 'inspiration',     label: 'Inspiration' },
  { key: 'materials',       label: 'Materials'   },
  { key: 'craftsmanship',   label: 'Craft'        },
  { key: 'occasionStyling', label: 'Viewing'      },
]
