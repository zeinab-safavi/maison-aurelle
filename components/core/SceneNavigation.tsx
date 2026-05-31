'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useSalon } from '@/context/SalonContext'

export default function SceneNavigation() {
  const { activeSceneIndex, selectedMood, nextScene, prevScene } = useSalon()

  const isFirst = activeSceneIndex === 0
  const isLast  = activeSceneIndex === 7

  // Scene 03 (index 2): next requires mood selection
  const nextBlocked = activeSceneIndex === 2 && !selectedMood

  const canGoNext = !isLast && !nextBlocked
  const canGoPrev = !isFirst

  return (
    <div className="fixed bottom-5 right-8 md:right-12 z-50 flex items-center gap-3">
      {/* Prev */}
      <motion.button
        onClick={canGoPrev ? prevScene : undefined}
        className={`flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-300
          ${canGoPrev
            ? 'border-aurelle-ivory/20 text-aurelle-ivory/50 hover:border-aurelle-ivory/40 hover:text-aurelle-ivory/80 cursor-pointer'
            : 'border-aurelle-ivory/08 text-aurelle-ivory/15 cursor-not-allowed'
          }`}
        whileHover={canGoPrev ? { scale: 1.05 } : {}}
        whileTap={canGoPrev ? { scale: 0.95 } : {}}
        aria-label="Previous scene"
      >
        <ChevronLeft size={14} strokeWidth={1.5} />
      </motion.button>

      {/* Next */}
      <motion.button
        onClick={canGoNext ? nextScene : undefined}
        className={`flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-300
          ${canGoNext
            ? 'border-aurelle-ivory/20 text-aurelle-ivory/50 hover:border-aurelle-ivory/40 hover:text-aurelle-ivory/80 cursor-pointer'
            : 'border-aurelle-ivory/08 text-aurelle-ivory/15 cursor-not-allowed'
          }`}
        whileHover={canGoNext ? { scale: 1.05 } : {}}
        whileTap={canGoNext ? { scale: 0.95 } : {}}
        aria-label="Next scene"
      >
        <ChevronRight size={14} strokeWidth={1.5} />
      </motion.button>
    </div>
  )
}
