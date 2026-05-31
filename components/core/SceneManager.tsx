'use client'

import { useLayoutEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useSalon } from '@/context/SalonContext'
import TopBar from '@/components/core/TopBar'
import RoomLabel from '@/components/core/RoomLabel'
import ProgressDots from '@/components/core/ProgressDots'
import SceneNavigation from '@/components/core/SceneNavigation'
import Scene01 from '@/components/scenes/Scene01_InvitationChamber'
import Scene02 from '@/components/scenes/Scene02_WelcomeSalon'
import Scene03 from '@/components/scenes/Scene03_MoodGallery'
import Scene04 from '@/components/scenes/Scene04_JewelryGallery'
import Scene05 from '@/components/scenes/Scene05_ProductStory'
import Scene06 from '@/components/scenes/Scene06_AdvisorRoom'
import Scene07 from '@/components/scenes/Scene07_AppointmentRoom'
import Scene08 from '@/components/scenes/Scene08_MaisonView'

const SCENE_COMPONENTS = [Scene01, Scene02, Scene03, Scene04, Scene05, Scene06, Scene07, Scene08]

export default function SceneManager() {
  const {
    activeSceneIndex,
    direction,
  } = useSalon()

  // Hard-block wheel events while on Room 05 (index 4).
  // Scene05 handles them itself; nothing else should see them.
  useLayoutEffect(() => {
    if (activeSceneIndex !== 4) return
    const block = (e: WheelEvent) => {
      e.preventDefault()
      e.stopImmediatePropagation()
    }
    // Bubble phase — catches anything that slips past Scene05's capture handler
    window.addEventListener('wheel', block, { passive: false })
    return () => window.removeEventListener('wheel', block)
  }, [activeSceneIndex])

  const ActiveScene = SCENE_COMPONENTS[activeSceneIndex]

  return (
    <div className="relative w-full h-full overflow-hidden bg-aurelle-black">
      <TopBar />

      <AnimatePresence mode="wait" custom={direction}>
        <ActiveScene key={activeSceneIndex} direction={direction} />
      </AnimatePresence>

      <RoomLabel />
      <ProgressDots />
      <SceneNavigation />
    </div>
  )
}
