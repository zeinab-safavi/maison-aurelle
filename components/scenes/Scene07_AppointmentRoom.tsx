'use client'

import { motion } from 'framer-motion'
import SceneShell from '@/components/core/SceneShell'
import AppointmentForm from '@/components/ui/AppointmentForm'
import { blurFadeUpStagger, blurFadeUpChild, glassPanelReveal } from '@/lib/animations'

interface Props { direction?: 1 | -1 }

const LOCATIONS = [
  'Paris — Rue Saint-Honoré',
  'London — Mayfair',
  'New York — Upper East Side',
  'Dubai — DIFC',
  'Private — Any Location',
]

export default function Scene07_AppointmentRoom({ direction = 1 }: Props) {
  return (
    <SceneShell sceneIndex={6} direction={direction}>

      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 55% 70% at 12% 50%, rgba(28,22,14,0.7) 0%, transparent 55%),
            radial-gradient(ellipse 45% 45% at 88% 50%, rgba(18,14,9,0.35) 0%, transparent 50%),
            #0c0a07
          `,
        }}
      />

      {/* ── Left atmospheric panel ── */}
      <div className="hidden md:flex absolute left-0 top-0 bottom-0 w-[40%] flex-col justify-center px-10 lg:px-16 pointer-events-none">

        {/* Faint vertical watermark */}
        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden"
          style={{ opacity: 0.032 }}
        >
          <span
            className="heading-editorial text-aurelle-ivory select-none"
            style={{
              fontSize:    'clamp(3rem, 7vw, 6rem)',
              writingMode: 'vertical-rl',
              transform:   'rotate(180deg)',
              letterSpacing: '0.1em',
            }}
          >
            MAISON AURELLE
          </span>
        </div>

        <motion.div
          variants={blurFadeUpStagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={blurFadeUpChild} className="flex items-center gap-3 mb-5">
            <div className="aurelle-rule" />
            <span className="overline-text">PRIVATE APPOINTMENT</span>
          </motion.div>

          <motion.h2
            variants={blurFadeUpChild}
            className="heading-editorial text-aurelle-ivory mb-4"
            style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.6rem)', lineHeight: 1.12 }}
          >
            A Private<br />
            <span className="heading-editorial-italic">Viewing.</span>
          </motion.h2>

          <motion.div variants={blurFadeUpChild}>
            <div className="aurelle-rule-long mb-5" />
          </motion.div>

          <motion.p
            variants={blurFadeUpChild}
            className="body-luxury mb-8"
            style={{ maxWidth: '260px' }}
          >
            Your advisor will arrange a personal presentation — at a time and place that suits you.
          </motion.p>

          <motion.div variants={blurFadeUpChild} className="flex flex-col gap-2.5">
            {LOCATIONS.map(loc => (
              <div key={loc} className="flex items-center gap-2.5">
                <div
                  className="flex-shrink-0 rounded-full"
                  style={{ width: '3px', height: '3px', background: 'rgba(245,240,232,0.18)' }}
                />
                <span className="overline-text" style={{ opacity: 0.42 }}>{loc}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* ── Right panel — form ── */}
      <div className="relative z-10 h-full flex items-center justify-end pt-14">
        <div className="w-full md:w-[56%] md:ml-auto flex items-center justify-center px-6 md:px-10 lg:px-14 py-8 overflow-y-auto luxury-scroll max-h-full">
          <motion.div
            className="glass w-full max-w-[400px] p-8 md:p-10"
            variants={glassPanelReveal}
            initial="hidden"
            animate="visible"
          >
            <div className="mb-7">
              <div className="flex items-center gap-3 mb-2.5">
                <div className="aurelle-rule" />
                <span className="overline-text">REQUEST A VIEWING</span>
              </div>
              <h3
                className="heading-editorial text-aurelle-ivory"
                style={{ fontSize: '1.15rem' }}
              >
                Reserve your session
              </h3>
            </div>

            <AppointmentForm />
          </motion.div>
        </div>
      </div>

    </SceneShell>
  )
}
