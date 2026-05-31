export interface SceneMetadata {
  index: number
  number: string
  label: string
  roomLabel: string
  topBarRight: string
}

export const SCENES: SceneMetadata[] = [
  { index: 0, number: '01', label: 'Invitation Chamber',    roomLabel: '01 / 08 — Invitation Chamber',    topBarRight: 'PRIVATE ACCESS' },
  { index: 1, number: '02', label: 'Welcome Salon',         roomLabel: '02 / 08 — Welcome Salon',         topBarRight: 'WELCOME' },
  { index: 2, number: '03', label: 'Mood Gallery',          roomLabel: '03 / 08 — Mood Gallery',          topBarRight: 'SELECT YOUR MOOD' },
  { index: 3, number: '04', label: 'Jewelry Gallery',       roomLabel: '04 / 08 — Jewelry Gallery',       topBarRight: 'THE COLLECTION' },
  { index: 4, number: '05', label: 'Product Story Chamber', roomLabel: '05 / 08 — Product Story Chamber', topBarRight: 'PIECE NARRATIVE' },
  { index: 5, number: '06', label: 'Advisor Room',          roomLabel: '06 / 08 — Advisor Room',          topBarRight: 'YOUR ADVISOR' },
  { index: 6, number: '07', label: 'Appointment Room',      roomLabel: '07 / 08 — Appointment Room',      topBarRight: 'PRIVATE APPOINTMENT' },
  { index: 7, number: '08', label: 'Maison View',           roomLabel: '08 / 08 — Maison View',           topBarRight: 'YOUR SALON' },
]
