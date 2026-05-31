import type { Variants, Transition, TargetAndTransition } from 'framer-motion'

/**
 * Cinematic transition definitions.
 * Each entry corresponds to the *destination* scene index.
 * Direction: 1 = entering (scrolling forward), -1 = returning (scrolling back)
 */

export interface CinematicTransition {
  enter: (direction: 1 | -1) => TargetAndTransition
  center: TargetAndTransition
  exit: (direction: 1 | -1) => TargetAndTransition
  transition: Transition
  exitTransition: Transition
}

// Default: zoom-in when going forward, zoom-out when going back
const defaultTransition: CinematicTransition = {
  enter: (d) => ({
    opacity: 0,
    scale: d > 0 ? 1.06 : 0.95,
    filter: 'blur(5px)',
  }),
  center: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
  },
  exit: (d) => ({
    opacity: 0,
    scale: d > 0 ? 0.95 : 1.06,
    filter: 'blur(5px)',
  }),
  transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] },
  exitTransition: { duration: 0.5, ease: [0.4, 0, 1, 1] },
}

// Scene 02: Camera push-in — entering scene zooms in slowly
const cameraPushIn: CinematicTransition = {
  enter: (d) => ({
    opacity: 0,
    scale: d > 0 ? 1.12 : 0.92,
    filter: 'blur(8px)',
  }),
  center: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
  },
  exit: (d) => ({
    opacity: 0,
    scale: d > 0 ? 0.94 : 1.1,
    filter: 'blur(6px)',
  }),
  transition: { duration: 1.3, ease: [0.16, 1, 0.3, 1] },
  exitTransition: { duration: 0.6, ease: [0.4, 0, 1, 1] },
}

// Scene 03: Gallery reveal — horizontal drift
const galleryReveal: CinematicTransition = {
  enter: (d) => ({
    opacity: 0,
    x: d > 0 ? 60 : -60,
    filter: 'blur(6px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
  },
  exit: (d) => ({
    opacity: 0,
    x: d > 0 ? -60 : 60,
    filter: 'blur(6px)',
  }),
  transition: { duration: 1.0, ease: [0.25, 0.1, 0.25, 1] },
  exitTransition: { duration: 0.55, ease: [0.4, 0, 1, 1] },
}

// Scene 04: Reveal from darkness — quick fade with upward drift
const darkReveal: CinematicTransition = {
  enter: (d) => ({
    opacity: 0,
    y: d > 0 ? 30 : -30,
    filter: 'blur(4px)',
  }),
  center: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
  },
  exit: (d) => ({
    opacity: 0,
    y: d > 0 ? -30 : 30,
    filter: 'blur(4px)',
  }),
  transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
  exitTransition: { duration: 0.5, ease: [0.4, 0, 1, 1] },
}

// Scene 05: Zoom into product — strong zoom in
const productZoom: CinematicTransition = {
  enter: (d) => ({
    opacity: 0,
    scale: d > 0 ? 1.15 : 0.88,
    filter: 'blur(10px)',
  }),
  center: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
  },
  exit: (d) => ({
    opacity: 0,
    scale: d > 0 ? 0.9 : 1.12,
    filter: 'blur(8px)',
  }),
  transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
  exitTransition: { duration: 0.6, ease: [0.4, 0, 1, 1] },
}

// Scene 06: Letter room — elegant fade
const letterFade: CinematicTransition = {
  enter: () => ({
    opacity: 0,
    filter: 'blur(12px)',
    scale: 1.02,
  }),
  center: {
    opacity: 1,
    filter: 'blur(0px)',
    scale: 1,
  },
  exit: () => ({
    opacity: 0,
    filter: 'blur(8px)',
    scale: 0.99,
  }),
  transition: { duration: 1.1, ease: [0.25, 0.1, 0.25, 1] },
  exitTransition: { duration: 0.55, ease: [0.4, 0, 1, 1] },
}

// Scene 07: Pan right — appointment room
const panRight: CinematicTransition = {
  enter: (d) => ({
    opacity: 0,
    x: d > 0 ? 80 : -80,
    filter: 'blur(4px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
  },
  exit: (d) => ({
    opacity: 0,
    x: d > 0 ? -80 : 80,
    filter: 'blur(4px)',
  }),
  transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
  exitTransition: { duration: 0.55, ease: [0.4, 0, 1, 1] },
}

// Scene 08: Workspace reveal — upward drift from darkness
const workspaceReveal: CinematicTransition = {
  enter: (d) => ({
    opacity: 0,
    y: d > 0 ? 40 : -40,
    filter: 'blur(6px)',
  }),
  center: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
  },
  exit: (d) => ({
    opacity: 0,
    y: d > 0 ? -40 : 40,
    filter: 'blur(6px)',
  }),
  transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
  exitTransition: { duration: 0.55, ease: [0.4, 0, 1, 1] },
}

export const SCENE_TRANSITIONS: CinematicTransition[] = [
  defaultTransition, // 0 — Invitation Chamber
  cameraPushIn,      // 1 — Welcome Salon
  galleryReveal,     // 2 — Mood Gallery
  darkReveal,        // 3 — Jewelry Gallery
  productZoom,       // 4 — Product Story
  letterFade,        // 5 — Advisor Room
  panRight,          // 6 — Appointment Room
  workspaceReveal,   // 7 — Maison View
]

/**
 * Build Framer Motion `variants` for a given scene index and direction.
 */
export function buildSceneVariants(sceneIndex: number, direction: 1 | -1): Variants {
  const t = SCENE_TRANSITIONS[sceneIndex] ?? SCENE_TRANSITIONS[0]
  return {
    enter: t.enter(direction),
    center: {
      ...t.center,
      transition: t.transition,
    },
    exit: {
      ...t.exit(direction),
      transition: t.exitTransition,
    },
  }
}
