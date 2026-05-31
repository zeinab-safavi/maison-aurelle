'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SceneShell from '@/components/core/SceneShell'
import { blurFadeUpStagger, blurFadeUpChild } from '@/lib/animations'
import { useSalon } from '@/context/SalonContext'

interface Props { direction?: 1 | -1 }

// ── Collection definitions ────────────────────────────────────────────────
// Each entry maps to a Product in products.ts via `productId`.
// Visual identity (gradient + accent) is declared here so Room 04 can be
// restyled independently of the product data.
const COLLECTIONS = [
  {
    productId:  'lumiere-drops',
    category:   'EARRINGS',
    metal:      '18k White Gold',
    name:       'Lumière\nDrops',
    poeticLine: 'Light, captured and held forever.',
    image:      '/images/room-04-lumiere-ring.png',
    gradient:   'linear-gradient(to bottom, rgba(6,14,6,0.35) 0%, rgba(6,14,6,0.55) 55%, rgba(4,10,4,0.82) 100%)',
    accent:     '210, 210, 220',
  },
  {
    productId:  'nuit-collar',
    category:   'NECKLACE',
    metal:      '22k Yellow Gold',
    name:       'Nuit\nCollar',
    poeticLine: 'The weight of stars, made wearable.',
    image:      '/images/room-04-nuit-collar.png',
    gradient:   'linear-gradient(to bottom, rgba(18,14,8,0.30) 0%, rgba(18,14,8,0.50) 55%, rgba(12,10,5,0.82) 100%)',
    accent:     '200, 185, 150',
  },
  {
    productId:  'silence-bracelet',
    category:   'BRACELET',
    metal:      'Platinum 950',
    name:       'Silence\nBracelet',
    poeticLine: 'Restraint, in its most expensive form.',
    image:      '/images/room-04-silence-bracelet.png',
    gradient:   'linear-gradient(to bottom, rgba(4,4,4,0.28) 0%, rgba(4,4,4,0.48) 55%, rgba(2,2,2,0.82) 100%)',
    accent:     '210, 215, 225',
  },
  {
    productId:  'heritage-bracelet',
    category:   'BRACELET',
    metal:      '18k Rose Gold',
    name:       'Héritage\nBracelet',
    poeticLine: 'Something borrowed, something eternal.',
    image:      '/images/room-04-heritage-drops.png',
    gradient:   'linear-gradient(to bottom, rgba(8,18,10,0.30) 0%, rgba(8,18,10,0.50) 55%, rgba(5,12,7,0.82) 100%)',
    accent:     '120, 190, 120',
  },
  {
    productId:  'archive-pendant',
    category:   'PENDANT',
    metal:      'Yellow Gold 20k',
    name:       'Archive\nPendant',
    poeticLine: 'History you can hold.',
    image:      '/images/room-04-archive-bangle.png',
    gradient:   'linear-gradient(to bottom, rgba(16,14,10,0.28) 0%, rgba(16,14,10,0.48) 55%, rgba(10,8,5,0.82) 100%)',
    accent:     '200, 175, 110',
  },
  {
    productId:  'ciel-pendant',
    category:   'PENDANT',
    metal:      'Platinum 950',
    name:       'Ciel\nPendant',
    poeticLine: 'The sky on a chain.',
    image:      '/images/room-04-ciel-pendant.png',
    gradient:   'linear-gradient(to bottom, rgba(4,12,20,0.32) 0%, rgba(4,12,20,0.52) 55%, rgba(3,8,14,0.82) 100%)',
    accent:     '100, 160, 220',
  },
]

// ── Per-card transform based on distance from active card ────────────────
const CARD_W    = 268   // px
const CARD_H    = 438   // px
const CARD_STEP = 294   // px between card centres

function slotTransform(offset: number) {
  const abs = Math.abs(offset)
  return {
    x:          offset * CARD_STEP,
    scale:      abs === 0 ? 1 : abs === 1 ? 0.76 : 0.60,
    opacity:    abs === 0 ? 1 : abs === 1 ? 0.70 : abs === 2 ? 0.38 : 0,
    rotateY:    -offset * 8,
    dimOpacity: abs === 0 ? 0 : abs === 1 ? 0.28 : 0.52,
    zIndex:     20 - abs * 4,
  }
}

const EASE = [0.16, 1, 0.3, 1] as const

export default function Scene04_JewelryGallery({ direction = 1 }: Props) {
  const { setProduct, nextScene } = useSalon()
  const [active, setActive] = useState(0)

  const handleEnter = () => {
    setProduct(COLLECTIONS[active].productId)
    nextScene()
  }

  const col = COLLECTIONS[active]

  return (
    <SceneShell sceneIndex={3} direction={direction}>

      {/* ── Room background ── */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 70% 55% at 50% 15%, rgba(28,22,12,0.9) 0%, rgba(10,8,6,1) 65%),
            linear-gradient(to bottom, #100d0a 0%, #0a0806 100%)
          `,
        }}
      />

      {/* Architectural guide lines — very faint */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.022 }}>
        <div className="absolute left-[18%]  top-0 bottom-0 w-px bg-aurelle-ivory" />
        <div className="absolute left-[82%]  top-0 bottom-0 w-px bg-aurelle-ivory" />
        <div className="absolute top-[28%]  left-0 right-0 h-px bg-aurelle-ivory" />
        <div className="absolute top-[76%]  left-0 right-0 h-px bg-aurelle-ivory" />
      </div>

      {/* ── Header ── */}
      <div className="absolute inset-0 z-30 pointer-events-none flex flex-col">
        <motion.div
          variants={blurFadeUpStagger}
          initial="hidden"
          animate="visible"
          className="pt-[72px] px-10 md:px-14"
        >
          <motion.div variants={blurFadeUpChild} className="flex items-center gap-3 mb-2.5">
            <div className="aurelle-rule" />
            <span className="overline-text">PRIVATE EXHIBITION — ROOM IV</span>
          </motion.div>

          <motion.h2
            variants={blurFadeUpChild}
            className="heading-editorial text-aurelle-ivory"
            style={{ fontSize: 'clamp(1.25rem, 2.4vw, 2rem)' }}
          >
            Select your collection.
          </motion.h2>

          <motion.p
            variants={blurFadeUpChild}
            className="font-sans text-aurelle-ivory/32 mt-1"
            style={{ fontSize: '0.72rem', letterSpacing: '0.045em', lineHeight: 1.5 }}
          >
            Each collection has its own private room. Choose one to enter.
          </motion.p>
        </motion.div>

        {/* Spacer — pushes CTA to bottom */}
        <div className="flex-1" />

        {/* ── Bottom CTA ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="pointer-events-auto pb-9 flex flex-col items-center gap-2.5"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4 }}
          >
            <button
              onClick={handleEnter}
              className="group flex items-center gap-3.5 px-8 py-3 glass
                         hover:bg-white/[0.07] transition-all duration-500"
              style={{ letterSpacing: '0.12em' }}
            >
              <span className="overline-text text-aurelle-ivory/75 group-hover:text-aurelle-ivory transition-colors duration-300">
                VIEW ITS CHAMBER
              </span>
              <motion.svg
                width="14" height="10" viewBox="0 0 14 10" fill="none"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path d="M1 5H13M9 1L13 5L9 9"
                  stroke={`rgba(${col.accent}, 0.75)`}
                  strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"
                />
              </motion.svg>
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Card carousel ── */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ perspective: '1800px', perspectiveOrigin: '50% 50%' }}
      >
        <div
          className="relative flex-shrink-0"
          style={{ width: CARD_W, height: CARD_H }}
        >
          {COLLECTIONS.map((c, i) => {
            const offset = i - active
            const t      = slotTransform(offset)
            const isActive    = offset === 0
            const isAdjacent  = Math.abs(offset) === 1

            return (
              <motion.div
                key={c.productId}
                className="absolute top-0 left-0 select-none"
                style={{
                  width:  CARD_W,
                  height: CARD_H,
                  zIndex: t.zIndex,
                  cursor: isActive ? 'pointer' : 'pointer',
                }}
                animate={{
                  x:       t.x,
                  scale:   t.scale,
                  opacity: t.opacity,
                  rotateY: t.rotateY,
                }}
                transition={{ duration: 0.75, ease: EASE }}
                onClick={() => isActive ? handleEnter() : setActive(i)}
                whileHover={!isActive ? { scale: t.scale * 1.04 } : undefined}
              >
                {/* Card surface */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ background: '#06080a' }}
                >
                  {/* Photo layer */}
                  {c.image && (
                    <motion.div
                      className="absolute inset-0"
                      animate={{ scale: isActive ? 1.0 : 1.04 }}
                      transition={{ duration: 0.75, ease: EASE }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={c.image}
                        alt=""
                        draggable={false}
                        className="w-full h-full object-cover select-none"
                        style={{ pointerEvents: 'none' }}
                      />
                    </motion.div>
                  )}

                  {/* Gradient overlay — preserves text legibility, mood tint */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: c.gradient }}
                  />

                  {/* Edge vignette */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(ellipse 88% 82% at 50% 45%, transparent 30%, rgba(0,0,0,0.52) 100%)',
                    }}
                  />

                  {/* Accent glow at top */}
                  <div
                    className="absolute top-0 left-0 right-0 h-28 pointer-events-none"
                    style={{
                      background: `radial-gradient(ellipse 75% 100% at 50% 0%, rgba(${c.accent}, 0.09) 0%, transparent 100%)`,
                    }}
                  />

                  {/* Left accent rule */}
                  <div
                    className="absolute top-10 bottom-10 left-0 w-px pointer-events-none"
                    style={{
                      background: `linear-gradient(to bottom, transparent, rgba(${c.accent}, 0.45) 30%, rgba(${c.accent}, 0.45) 70%, transparent)`,
                    }}
                  />

                  {/* ── Card top: category + metal ── */}
                  <div className="absolute top-7 left-6 right-6 pointer-events-none">
                    <div className="flex items-center gap-2 mb-1">
                      <div
                        className="h-px w-5 flex-shrink-0"
                        style={{ background: `rgba(${c.accent}, 0.65)` }}
                      />
                      <span
                        className="font-sans uppercase tracking-widest"
                        style={{ fontSize: '0.46rem', color: `rgba(${c.accent}, 0.85)` }}
                      >
                        {c.category}
                      </span>
                    </div>
                    <span
                      className="font-sans text-aurelle-ivory/28 uppercase tracking-widest"
                      style={{ fontSize: '0.42rem' }}
                    >
                      {c.metal}
                    </span>
                  </div>

                  {/* ── Card centre: collection name ── */}
                  <div className="absolute inset-0 flex items-center justify-center px-6 pointer-events-none">
                    <h3
                      className="heading-editorial text-aurelle-ivory text-center leading-snug"
                      style={{
                        fontSize:    'clamp(1.55rem, 3.2vw, 2.1rem)',
                        letterSpacing: '-0.01em',
                        textShadow:  `0 2px 28px rgba(${c.accent}, 0.18)`,
                        whiteSpace:  'pre-line',
                      }}
                    >
                      {c.name}
                    </h3>
                  </div>

                  {/* ── Card bottom: divider + poetic line ── */}
                  <div className="absolute bottom-7 left-6 right-6 pointer-events-none">
                    <div
                      className="h-px mb-4"
                      style={{
                        background: `linear-gradient(to right, rgba(${c.accent}, 0.35), transparent)`,
                      }}
                    />
                    <p
                      className="font-serif italic text-aurelle-ivory/42"
                      style={{ fontSize: '0.68rem', lineHeight: 1.55 }}
                    >
                      {c.poeticLine}
                    </p>

                    {/* Active hint */}
                    {isActive && (
                      <motion.p
                        className="font-sans uppercase text-aurelle-ivory/35 mt-2.5"
                        style={{ fontSize: '0.44rem', letterSpacing: '0.14em' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.35 }}
                      >
                        TAP TO ENTER — OR USE BUTTON BELOW
                      </motion.p>
                    )}
                  </div>

                  {/* ── Darkness overlay — dims inactive cards ── */}
                  <motion.div
                    className="absolute inset-0 bg-black pointer-events-none"
                    animate={{ opacity: t.dimOpacity }}
                    transition={{ duration: 0.75, ease: EASE }}
                  />

                  {/* ── Active: accent border ── */}
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    animate={{
                      opacity:   isActive ? 1 : 0,
                      boxShadow: isActive
                        ? `inset 0 0 0 1px rgba(${c.accent}, 0.38), 0 0 50px rgba(${c.accent}, 0.07)`
                        : 'inset 0 0 0 0px transparent',
                    }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Adjacent hover hint — faint border */}
                  {isAdjacent && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{ boxShadow: `inset 0 0 0 1px rgba(${c.accent}, 0.10)` }}
                    />
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* ── Side navigation arrows ── */}
      <div className="absolute inset-0 z-40 pointer-events-none flex items-center justify-between px-5 md:px-8">
        <motion.button
          className="pointer-events-auto p-3 opacity-0 hover:opacity-60 transition-opacity duration-300"
          style={{ opacity: active > 0 ? undefined : 0, pointerEvents: active > 0 ? 'auto' : 'none' }}
          animate={{ opacity: active > 0 ? 0.28 : 0, x: active > 0 ? 0 : -8 }}
          transition={{ duration: 0.4 }}
          onClick={() => setActive(prev => Math.max(0, prev - 1))}
          aria-label="Previous collection"
        >
          <svg width="9" height="16" viewBox="0 0 9 16" fill="none">
            <path d="M7.5 1.5L1.5 8L7.5 14.5"
              stroke="rgba(245,240,232,0.9)" strokeWidth="1.1"
              strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>
        </motion.button>

        <motion.button
          className="pointer-events-auto p-3"
          animate={{ opacity: active < COLLECTIONS.length - 1 ? 0.28 : 0, x: active < COLLECTIONS.length - 1 ? 0 : 8 }}
          style={{ pointerEvents: active < COLLECTIONS.length - 1 ? 'auto' : 'none' }}
          transition={{ duration: 0.4 }}
          onClick={() => setActive(prev => Math.min(COLLECTIONS.length - 1, prev + 1))}
          aria-label="Next collection"
        >
          <svg width="9" height="16" viewBox="0 0 9 16" fill="none">
            <path d="M1.5 1.5L7.5 8L1.5 14.5"
              stroke="rgba(245,240,232,0.9)" strokeWidth="1.1"
              strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>
        </motion.button>
      </div>

      {/* ── Progress dots ── */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 pointer-events-none">
        {COLLECTIONS.map((_, i) => (
          <motion.div
            key={i}
            className="rounded-full"
            animate={{
              width:           i === active ? 18 : 4,
              height:          4,
              backgroundColor: i === active
                ? `rgba(${COLLECTIONS[active].accent}, 0.7)`
                : 'rgba(245,240,232,0.18)',
            }}
            transition={{ duration: 0.45, ease: EASE }}
          />
        ))}
      </div>

      {/* Mobile: horizontal snap scroll fallback */}
      <div
        className="md:hidden absolute inset-0 flex items-center overflow-x-auto gap-4 px-6 pb-12 luxury-scroll"
        style={{ scrollSnapType: 'x mandatory', zIndex: 50 }}
      >
        {COLLECTIONS.map((c, i) => (
          <div
            key={c.productId}
            className="flex-shrink-0"
            style={{ width: '72vw', height: '58vh', scrollSnapAlign: 'center' }}
            onClick={() => { setProduct(c.productId); nextScene() }}
          >
            <div className="w-full h-full overflow-hidden" style={{ background: c.gradient }}>
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div className="text-center">
                  <span
                    className="font-sans uppercase tracking-widest block mb-4"
                    style={{ fontSize: '0.48rem', color: `rgba(${c.accent}, 0.85)` }}
                  >
                    {c.category}
                  </span>
                  <h3
                    className="heading-editorial text-aurelle-ivory leading-snug"
                    style={{ fontSize: 'clamp(1.4rem, 5vw, 2rem)', whiteSpace: 'pre-line' }}
                  >
                    {c.name}
                  </h3>
                  <p className="font-serif italic text-aurelle-ivory/40 mt-4" style={{ fontSize: '0.7rem' }}>
                    {c.poeticLine}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

    </SceneShell>
  )
}
