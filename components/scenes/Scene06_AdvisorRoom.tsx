'use client'

import { motion } from 'framer-motion'
import SceneShell from '@/components/core/SceneShell'
import AdvisorLetter from '@/components/ui/AdvisorLetter'
import { blurFadeUpStagger, blurFadeUpChild } from '@/lib/animations'
import { useSalon } from '@/context/SalonContext'

interface Props { direction?: 1 | -1 }

export default function Scene06_AdvisorRoom({ direction = 1 }: Props) {
  const { setAdvisorMessageGenerated } = useSalon()

  return (
    <SceneShell sceneIndex={5} direction={direction}>
      {/* Background — top-lit espresso */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 70% 50% at 50% -5%, rgba(55,44,28,0.32) 0%, transparent 65%),
            radial-gradient(ellipse 40% 40% at 80% 80%, rgba(30,24,16,0.2) 0%, transparent 60%),
            #0d0b08
          `,
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent 60%, rgba(5,4,3,0.5) 100%)' }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col pt-14">
        <motion.div
          variants={blurFadeUpStagger}
          initial="hidden"
          animate="visible"
          className="px-8 md:px-12 pt-6 pb-4 flex-shrink-0"
        >
          <motion.div variants={blurFadeUpChild} className="flex items-center gap-3 mb-2">
            <div className="aurelle-rule" />
            <span className="overline-text">PRIVATE CORRESPONDENCE</span>
          </motion.div>
          <motion.h2
            variants={blurFadeUpChild}
            className="heading-editorial text-aurelle-ivory"
            style={{ fontSize: 'clamp(1.3rem, 2.8vw, 2.2rem)' }}
          >
            A Note from Your Advisor
          </motion.h2>
        </motion.div>

        {/* Internally scrollable — won't trigger scene change mid-scroll */}
        <div className="flex-1 overflow-y-auto luxury-scroll">
          <div className="px-8 md:px-12 py-4 pb-20">
            <AdvisorLetter onGenerate={setAdvisorMessageGenerated} />
          </div>
        </div>
      </div>

      {/* Maison mark */}
      <div
        className="absolute bottom-16 right-8 md:right-12 text-right pointer-events-none"
        style={{ opacity: 0.055 }}
      >
        <p className="font-serif italic text-aurelle-ivory select-none" style={{ fontSize: 'clamp(0.7rem, 1.5vw, 1rem)' }}>
          Maison Aurelle
        </p>
        <p className="overline-text" style={{ opacity: 1 }}>Est. 1947 — Paris</p>
      </div>
    </SceneShell>
  )
}
