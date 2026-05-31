'use client'

import { motion } from 'framer-motion'
import SceneShell from '@/components/core/SceneShell'
import MoodCard from '@/components/ui/MoodCard'
import { blurFadeUpStagger, blurFadeUpChild } from '@/lib/animations'
import { useSalon } from '@/context/SalonContext'
import { MOODS } from '@/data/moods'
import type { MoodId } from '@/context/SalonContext'

interface Props { direction?: 1 | -1 }

export default function Scene03_MoodGallery({ direction = 1 }: Props) {
  const { selectedMood, setMood, nextScene } = useSalon()

  return (
    <SceneShell sceneIndex={2} direction={direction}>
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 0%, rgba(25,20,14,0.9) 0%, rgba(8,6,4,1) 60%),
            #080604
          `,
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(4,3,2,0.62) 100%)',
        }}
      />

      <div className="relative z-10 h-full flex flex-col pt-14">
        {/* Header */}
        <motion.div
          variants={blurFadeUpStagger}
          initial="hidden"
          animate="visible"
          className="px-8 md:px-12 pt-6 pb-5 flex-shrink-0"
        >
          <motion.div variants={blurFadeUpChild} className="flex items-center gap-3 mb-3">
            <div className="aurelle-rule" />
            <span className="overline-text">SELECT YOUR MOOD</span>
          </motion.div>
          <motion.h2
            variants={blurFadeUpChild}
            className="heading-editorial text-aurelle-ivory"
            style={{ fontSize: 'clamp(1.4rem, 3vw, 2.4rem)' }}
          >
            How do you wish to be seen tonight?
          </motion.h2>
        </motion.div>

        {/* Mood grid */}
        <motion.div
          className="flex-1 grid grid-cols-2 gap-0.5 px-0.5 pb-16 min-h-0"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {MOODS.map((mood) => (
            <MoodCard
              key={mood.id}
              mood={mood}
              selected={selectedMood === mood.id}
              onSelect={() => setMood(mood.id as MoodId)}
            />
          ))}
        </motion.div>

        {/* Continue prompt after selection */}
        {selectedMood && (
          <motion.div
            className="absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-4"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="overline-text opacity-60">Scroll to continue</span>
            <motion.svg
              width="16" height="10" viewBox="0 0 16 10" fill="none"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path d="M1 5H15M11 1L15 5L11 9" stroke="rgba(245,240,232,0.5)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
            </motion.svg>
          </motion.div>
        )}
      </div>
    </SceneShell>
  )
}
