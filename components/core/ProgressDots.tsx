'use client'

import { motion } from 'framer-motion'
import { useSalon } from '@/context/SalonContext'

const TOTAL = 8

export default function ProgressDots() {
  const { activeSceneIndex, goToScene } = useSalon()

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-[10px]">
      {Array.from({ length: TOTAL }).map((_, i) => (
        <button
          key={i}
          onClick={() => goToScene(i)}
          className="flex items-center justify-center w-4 h-4 group"
          aria-label={`Go to scene ${i + 1}`}
        >
          <motion.div
            className="rounded-full bg-aurelle-ivory"
            animate={{
              width:   i === activeSceneIndex ? 6 : 4,
              height:  i === activeSceneIndex ? 6 : 4,
              opacity: i === activeSceneIndex ? 0.75 : 0.22,
            }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          />
        </button>
      ))}
    </div>
  )
}
