'use client'

import { useSalon } from '@/context/SalonContext'
import { SCENES } from '@/data/scenes'

export default function RoomLabel() {
  const { activeSceneIndex } = useSalon()
  const scene = SCENES[activeSceneIndex]

  return (
    <div className="fixed bottom-6 left-8 md:left-12 z-50">
      <span className="overline-text">{scene.roomLabel}</span>
    </div>
  )
}
