'use client'

import { useSalon } from '@/context/SalonContext'
import { SCENES } from '@/data/scenes'

export default function TopBar() {
  const { activeSceneIndex } = useSalon()
  const scene = SCENES[activeSceneIndex]

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-12"
      style={{ height: '56px' }}
    >
      {/* Subtle top border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-aurelle-ivory/[0.05]" />

      {/* Left: Maison name */}
      <span
        className="overline-text text-aurelle-ivory/70"
        style={{ letterSpacing: '0.32em' }}
      >
        MAISON AURELLE
      </span>

      {/* Right: Context label */}
      <span className="overline-text hidden sm:block">
        {scene.topBarRight}
      </span>
    </div>
  )
}
