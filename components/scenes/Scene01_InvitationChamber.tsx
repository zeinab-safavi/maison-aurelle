'use client'

import { motion } from 'framer-motion'
import SceneShell from '@/components/core/SceneShell'
import BackgroundVideo from '@/components/core/BackgroundVideo'
import GlassButton from '@/components/core/GlassButton'
import { blurFadeUpStagger, blurFadeUpChild } from '@/lib/animations'
import { useSalon } from '@/context/SalonContext'

interface Props { direction?: 1 | -1 }

const VIDEO_SRC = '/videos/room-01-intro.mp4'

// Fallback gradient used when video is unavailable
const FALLBACK_CSS = `
  radial-gradient(ellipse 55% 55% at 28% 40%, rgba(62,50,34,0.20) 0%, transparent 62%),
  radial-gradient(ellipse 40% 40% at 72% 25%, rgba(40,34,22,0.14) 0%, transparent 58%),
  #0a0806
`

export default function Scene01_InvitationChamber({ direction = 1 }: Props) {
  const { nextScene } = useSalon()

  return (
    <SceneShell sceneIndex={0} direction={direction}>

      {/* ── Video background — autoplay, loop, muted ── */}
      <BackgroundVideo src={VIDEO_SRC} fallbackCss={FALLBACK_CSS} />

      {/* ── Very thin dark vignette — only at the extreme edges ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 92% 90% at 50% 50%, transparent 55%, rgba(5,4,3,0.55) 100%)',
        }}
      />

      {/* ── Architectural grid lines (very faint, adds depth without covering video) ── */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.03 }}>
        <div className="absolute left-[25%] top-0 bottom-0 w-px bg-aurelle-ivory" />
        <div className="absolute left-[75%] top-0 bottom-0 w-px bg-aurelle-ivory" />
        <div className="absolute top-[33%] left-0 right-0 h-px bg-aurelle-ivory" />
        <div className="absolute top-[67%] left-0 right-0 h-px bg-aurelle-ivory" />
      </div>

      {/* ── UI layer ── */}
      <div className="absolute inset-0 z-10 pointer-events-none">

        {/* Main content block — left-aligned, vertically centered */}
        <div className="absolute inset-0 flex items-center pointer-events-auto">
          <div className="px-10 md:px-16 lg:px-24 max-w-2xl">
            <motion.div
              variants={blurFadeUpStagger}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-6"
            >
              {/* Overline */}
              <motion.div variants={blurFadeUpChild} className="flex items-center gap-4">
                <div className="aurelle-rule" />
                <span className="overline-text">INVITATION ONLY</span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={blurFadeUpChild}
                className="heading-editorial text-aurelle-ivory"
                style={{
                  fontSize: 'clamp(2.4rem, 5vw, 4.5rem)',
                  letterSpacing: '-0.01em',
                  textShadow: '0 2px 40px rgba(0,0,0,0.35)',
                }}
              >
                Enter the<br />
                <span className="heading-editorial-italic">Private Salon</span>
              </motion.h1>

              {/* Divider */}
              <motion.div variants={blurFadeUpChild}>
                <div className="aurelle-rule-long" />
              </motion.div>

              {/* Body */}
              <motion.p
                variants={blurFadeUpChild}
                className="body-luxury max-w-xs"
                style={{ textShadow: '0 1px 20px rgba(0,0,0,0.4)' }}
              >
                A private digital journey through rare jewels,
                heritage, and light. Curated for a single guest.
              </motion.p>

              {/* CTAs */}
              <motion.div
                variants={blurFadeUpChild}
                className="flex flex-col items-start gap-4 mt-1"
              >
                {/* Primary — glass button */}
                <GlassButton size="lg" onClick={nextScene}>
                  Enter the Salon
                </GlassButton>

                {/* Secondary ghost link */}
                <button
                  className="overline-text opacity-35 hover:opacity-65
                             transition-opacity duration-300 cursor-pointer"
                  style={{ fontSize: '0.6rem' }}
                >
                  Request Private Access
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Faint watermark MA — bottom-right */}
        <div
          className="absolute bottom-14 right-10 md:right-16 select-none pointer-events-none"
          style={{ opacity: 0.06 }}
        >
          <span
            className="heading-editorial text-aurelle-ivory"
            style={{ fontSize: 'clamp(4rem, 10vw, 8rem)', lineHeight: 1 }}
          >
            MA
          </span>
        </div>

      </div>

      {/* ── Scroll hint ── */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20
                   flex flex-col items-center gap-2 pointer-events-none"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <span
          className="overline-text"
          style={{ opacity: 0.38, fontSize: '0.55rem' }}
        >
          SCROLL TO ENTER
        </span>
        <ScrollChevron />
      </motion.div>

    </SceneShell>
  )
}

// ── Sub-components ──────────────────────────────────────────────────────────

function ScrollChevron() {
  return (
    <motion.div
      animate={{ y: [0, 6, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
        <path
          d="M1 1.5L6 6.5L11 1.5"
          stroke="rgba(245,240,232,0.32)"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  )
}
