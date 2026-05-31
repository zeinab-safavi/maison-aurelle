'use client'

import { useState, useRef, useEffect, useLayoutEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SceneShell from '@/components/core/SceneShell'
import GlassButton from '@/components/core/GlassButton'
import { blurFadeUpStagger, blurFadeUpChild } from '@/lib/animations'
import { useSalon } from '@/context/SalonContext'
import { PRODUCTS, STORY_SECTIONS } from '@/data/products'

interface Props { direction?: 1 | -1 }

export default function Scene05_ProductStory({ direction = 1 }: Props) {
  const { selectedProduct, goToScene } = useSalon()
  const [activeSection, setActiveSection] = useState(0)

  const product     = PRODUCTS.find(p => p.id === selectedProduct) ?? PRODUCTS[0]
  const section     = STORY_SECTIONS[activeSection]
  const sectionText = product.story[section.key]

  const containerRef   = useRef<HTMLDivElement>(null)
  const videoRef       = useRef<HTMLVideoElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const scrollHintRef  = useRef<HTMLDivElement>(null)
  const hintShownRef   = useRef(true)
  // playActiveRef is true from the moment play() is called until the video
  // ends or is manually reset. This is the ONLY gate used — no setTimeout.
  const playActiveRef  = useRef(false)

  // Progress bar and ended-gate are handled via React event props on the
  // <video> element below. Using addEventListener here would break on product
  // change: the video remounts (key={product.videoPath}) but this effect only
  // runs once, leaving the new element without listeners.

  // ── Reset on product change ──────────────────────────────────────────
  useEffect(() => {
    setActiveSection(0)
    playActiveRef.current = false
    hintShownRef.current  = true
    const v = videoRef.current
    if (v) { v.pause(); v.currentTime = 0 }
    if (progressBarRef.current) progressBarRef.current.style.transform = 'scaleX(0)'
    if (scrollHintRef.current) {
      scrollHintRef.current.style.transition = 'none'
      scrollHintRef.current.style.opacity    = '1'
    }
  }, [product.id])

  // ── Wheel & touch — attached to container, capture phase ─────────────
  // Scroll down  → play video from beginning
  // Scroll up    → pause + rewind to 0
  // All wheel events are swallowed here — scene NEVER navigates via scroll
  useLayoutEffect(() => {
    const el = containerRef.current
    if (!el) return

    const fadeHint = () => {
      if (hintShownRef.current) {
        hintShownRef.current = false
        if (scrollHintRef.current) {
          scrollHintRef.current.style.transition = 'opacity 0.8s ease'
          scrollHintRef.current.style.opacity    = '0'
        }
      }
    }

    // ── play from frame 0 ──────────────────────────────────────────────
    // Sets the gate BEFORE calling play() so the entire burst of wheel
    // events that fires from one physical gesture sees the gate already
    // closed. Does NOT seek if video is already at 0 to avoid frame jumps.
    const playFromStart = () => {
      const video = videoRef.current
      if (!video) return
      // Gate: if play is already active (started but not ended), do nothing
      if (playActiveRef.current) return
      playActiveRef.current = true          // close gate synchronously
      if (video.ended || video.currentTime > 0.05) {
        video.currentTime = 0               // only seek if not already at start
      }
      video.play().catch(() => { playActiveRef.current = false })
    }

    // ── reset to start ─────────────────────────────────────────────────
    const resetVideo = () => {
      const video = videoRef.current
      if (!video) return
      playActiveRef.current = false
      video.pause()
      video.currentTime = 0
      if (progressBarRef.current) progressBarRef.current.style.transform = 'scaleX(0)'
    }

    const onWheel = (e: WheelEvent) => {
      // Swallow ALL wheel events — scene NEVER navigates via scroll
      e.preventDefault()
      e.stopImmediatePropagation()

      fadeHint()

      if (e.deltaY > 0) {
        playFromStart()
      } else {
        resetVideo()
      }
    }

    const touchStartY = { current: 0 }
    const onTouchStart = (e: TouchEvent) => { touchStartY.current = e.touches[0].clientY }
    const onTouchEnd   = (e: TouchEvent) => {
      const dy = touchStartY.current - e.changedTouches[0].clientY
      if      (dy >  20) playFromStart()
      else if (dy < -20) resetVideo()
    }

    el.addEventListener('wheel',      onWheel,      { passive: false, capture: true })
    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchend',   onTouchEnd,   { passive: true })

    return () => {
      el.removeEventListener('wheel',      onWheel,      { capture: true })
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchend',   onTouchEnd)
    }
  }, [])

  const objPos = product.videoObjectPosition ?? '50% 50%'

  return (
    <SceneShell sceneIndex={4} direction={direction}>

      <div
        ref={containerRef}
        className="absolute inset-0"
        style={{ touchAction: 'none' }}
      >

        {/* Base */}
        <div className="absolute inset-0" style={{ background: '#080604' }} />

        {/* Full-bleed video */}
        <motion.div
          key={product.videoPath}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, ease: 'easeInOut' }}
        >
          {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
          <video
            ref={videoRef}
            src={product.videoPath}
            muted
            playsInline
            preload="auto"
            onLoadedMetadata={() => {
              const v = videoRef.current
              if (v) { v.currentTime = 0; v.pause() }
            }}
            onTimeUpdate={() => {
              const v = videoRef.current
              if (!v || !v.duration || !progressBarRef.current) return
              progressBarRef.current.style.transform = `scaleX(${v.currentTime / v.duration})`
            }}
            onEnded={() => { playActiveRef.current = false }}
            className="absolute inset-0 w-full h-full"
            style={{ objectFit: 'cover', objectPosition: objPos, pointerEvents: 'none' }}
          />
        </motion.div>

        {/* Scroll hint */}
        <div
          ref={scrollHintRef}
          className="absolute bottom-20 left-10 z-20 flex items-center gap-2.5 pointer-events-none select-none"
          style={{ opacity: 1 }}
        >
          <svg width="12" height="18" viewBox="0 0 12 18" fill="none">
            <rect x="0.6" y="0.6" width="10.8" height="16.8" rx="5.4"
              stroke="rgba(245,240,232,0.38)" strokeWidth="0.8" />
            <motion.rect
              x="4.5" y="3.5" width="3" height="4.5" rx="1.5"
              fill="rgba(245,240,232,0.38)"
              animate={{ y: [3.5, 9, 3.5] }}
              transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
          <span
            className="font-sans uppercase"
            style={{ fontSize: '0.5rem', color: 'rgba(245,240,232,0.38)', letterSpacing: '0.15em' }}
          >
            Scroll to play
          </span>
        </div>

        {/* Progress bar */}
        <div
          className="absolute bottom-0 left-0 z-20 pointer-events-none"
          style={{ width: '54%', height: '1px', background: 'rgba(245,240,232,0.08)' }}
        >
          <div
            ref={progressBarRef}
            className="h-full origin-left"
            style={{ background: 'rgba(245,240,232,0.42)', transform: 'scaleX(0)' }}
          />
        </div>

        {/* Right content panel */}
        <div
          className="absolute right-0 top-0 bottom-0 z-30 flex flex-col"
          style={{
            width:      '46%',
            maxWidth:   '540px',
            background: 'linear-gradient(to right, transparent 0%, rgba(8,6,4,0.82) 22%, rgba(8,6,4,0.96) 55%, rgba(8,6,4,0.99) 100%)',
          }}
        >
          <div className="flex flex-col h-full overflow-hidden px-8 md:px-10 pt-[68px] pb-5">

            {/* Header */}
            <motion.div
              variants={blurFadeUpStagger}
              initial="hidden"
              animate="visible"
              className="flex-shrink-0"
            >
              <motion.div variants={blurFadeUpChild} className="flex items-center gap-3 mb-2.5">
                <div className="aurelle-rule" />
                <span className="overline-text" style={{ opacity: 0.42 }}>PIECE NARRATIVE</span>
              </motion.div>

              <motion.p
                variants={blurFadeUpChild}
                className="overline-text mb-2"
                style={{ opacity: 0.26, fontSize: '0.56rem', letterSpacing: '0.18em' }}
              >
                {product.category.toUpperCase()} — {product.metal}
              </motion.p>

              <motion.h2
                variants={blurFadeUpChild}
                className="heading-editorial text-aurelle-ivory leading-tight"
                style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2.3rem)' }}
              >
                {product.name}
              </motion.h2>

              <motion.p
                variants={blurFadeUpChild}
                className="font-serif italic text-aurelle-ivory/28 mt-1.5"
                style={{ fontSize: '0.8rem', lineHeight: 1.65 }}
              >
                {product.poeticLine}
              </motion.p>

              <motion.p
                variants={blurFadeUpChild}
                className="overline-text mt-1.5"
                style={{ opacity: 0.17, fontSize: '0.54rem' }}
              >
                {product.stone}
              </motion.p>
            </motion.div>

            {/* Tab bar */}
            <motion.div
              variants={blurFadeUpChild}
              initial="hidden"
              animate="visible"
              className="flex-shrink-0 mt-6 overflow-x-auto luxury-scroll"
            >
              <div className="flex gap-5 border-b border-aurelle-ivory/[0.07] min-w-max pr-2">
                {STORY_SECTIONS.map((s, i) => (
                  <button
                    key={s.key}
                    onClick={() => setActiveSection(i)}
                    className={`story-tab ${i === activeSection ? 'active' : ''}`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Tab content */}
            <div className="flex-1 mt-6 overflow-y-auto luxury-scroll min-h-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSection}
                  initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
                  exit={{    opacity: 0, y: -10, filter: 'blur(5px)' }}
                  transition={{ duration: 0.95, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <div className="flex items-start gap-3.5 mb-5">
                    <div
                      className="flex-shrink-0 mt-1"
                      style={{ width: '1px', height: '44px', background: 'rgba(245,240,232,0.15)' }}
                    />
                    <div>
                      <h3
                        className="heading-editorial text-aurelle-ivory/58"
                        style={{ fontSize: '0.88rem', letterSpacing: '0.04em' }}
                      >
                        {section.label}
                      </h3>
                      <p className="overline-text mt-0.5" style={{ opacity: 0.18, fontSize: '0.52rem' }}>
                        {activeSection + 1} / {STORY_SECTIONS.length}
                      </p>
                    </div>
                  </div>

                  <p
                    className="font-serif text-aurelle-ivory/48 leading-[2.05]"
                    style={{ fontSize: '0.86rem', paddingLeft: '20px' }}
                  >
                    {sectionText}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* CTA */}
            <motion.div
              variants={blurFadeUpChild}
              initial="hidden"
              animate="visible"
              className="flex-shrink-0 pt-4 pb-1 flex flex-col gap-2.5 border-t border-aurelle-ivory/[0.06]"
            >
              <GlassButton size="md" onClick={() => goToScene(6)}>
                Request Private Appointment
              </GlassButton>
              <div className="flex items-center gap-3">
                <span className="overline-text" style={{ opacity: 0.18 }}>No obligation</span>
                <div className="w-px h-3 bg-aurelle-ivory/10" />
                <span className="overline-text" style={{ opacity: 0.18 }}>Strictly Confidential</span>
              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </SceneShell>
  )
}
