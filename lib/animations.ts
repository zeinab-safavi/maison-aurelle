import type { Variants } from 'framer-motion'

// ─── Framer Motion Variants ──────────────────────────────────────────────────

export const blurFadeUp: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.2, ease: 'easeOut' },
  },
}

export const blurFadeUpStagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.2 },
  },
}

export const blurFadeUpChild: Variants = {
  hidden: { opacity: 0, y: 22, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.0, ease: [0.25, 0.1, 0.25, 1] },
  },
}

export const blurFadeUpChildSlow: Variants = {
  hidden: { opacity: 0, y: 16, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.6, ease: [0.25, 0.1, 0.25, 1] },
  },
}

export const cameraZoom: Variants = {
  initial: { scale: 1.06, opacity: 0.7 },
  animate: {
    scale: 1.0,
    opacity: 1,
    transition: { duration: 3.0, ease: [0.25, 0.1, 0.25, 1] },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1.0, ease: 'easeOut' },
  },
}

export const sceneEnter: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.4, ease: 'easeIn' },
  },
}

export const glassPanelReveal: Variants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(12px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.4, ease: [0.25, 0.1, 0.25, 1] },
  },
}

export const glassPanelStagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.18, delayChildren: 0.3 },
  },
}

export const slideInFromRight: Variants = {
  hidden: { opacity: 0, x: 40, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.1, ease: [0.25, 0.1, 0.25, 1] },
  },
}

export const scaleReveal: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] },
  },
}

// ─── GSAP Helpers ─────────────────────────────────────────────────────────────
// All GSAP calls must be inside useEffect — these helpers accept the gsap instance.

export function gsapTypewriter(
  gsap: { to: (...args: unknown[]) => void; fromTo: (...args: unknown[]) => void },
  chars: NodeListOf<Element> | Element[]
) {
  gsap.fromTo(
    chars,
    { opacity: 0 },
    {
      opacity: 1,
      duration: 0.04,
      stagger: 0.025,
      ease: 'none',
    }
  )
}

export function gsapSceneEnter(
  gsap: { fromTo: (...args: unknown[]) => void },
  target: Element
) {
  gsap.fromTo(
    target,
    { opacity: 0, y: 14 },
    { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out' }
  )
}
