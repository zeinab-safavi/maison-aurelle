'use client'

import { useRef, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import SceneShell from '@/components/core/SceneShell'
import GlassButton from '@/components/core/GlassButton'
import { blurFadeUpStagger, blurFadeUpChild } from '@/lib/animations'
import { useSalon } from '@/context/SalonContext'

interface Props { direction?: 1 | -1 }

const IMG_BASE  = '/images/room-02-base.png'   // no flowers  — always visible
const IMG_HOVER = '/images/room-02-hover.png'  // with flowers — revealed on hover

// Lerp helper
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

export default function Scene02_WelcomeSalon({ direction = 1 }: Props) {
  const { nextScene } = useSalon()

  const containerRef  = useRef<HTMLDivElement>(null)
  const hoverRef      = useRef<HTMLDivElement>(null)

  // rAF-smoothed cursor position
  const targetX  = useRef(50)
  const targetY  = useRef(50)
  const currentX = useRef(50)
  const currentY = useRef(50)
  const rafId    = useRef<number | null>(null)
  const hovering = useRef(false)

  // Write the CSS mask directly to the DOM element
  const applyMask = useCallback((x: number, y: number) => {
    const el = hoverRef.current
    if (!el) return
    const mask =
      `radial-gradient(ellipse 62% 72% at ${x.toFixed(1)}% ${y.toFixed(1)}%, ` +
      `black 0%, black 28%, rgba(0,0,0,0.45) 58%, transparent 82%)`
    el.style.webkitMaskImage = mask
    el.style.maskImage       = mask
  }, [])

  // rAF loop — lerps current → target for silky cursor lag
  const startLoop = useCallback(() => {
    if (rafId.current !== null) return // already running

    const tick = () => {
      currentX.current = lerp(currentX.current, targetX.current, 0.1)
      currentY.current = lerp(currentY.current, targetY.current, 0.1)
      applyMask(currentX.current, currentY.current)

      if (hovering.current) {
        rafId.current = requestAnimationFrame(tick)
      } else {
        // keep ticking until we've converged (so the exit glide finishes)
        const dx = Math.abs(currentX.current - targetX.current)
        const dy = Math.abs(currentY.current - targetY.current)
        if (dx > 0.05 || dy > 0.05) {
          rafId.current = requestAnimationFrame(tick)
        } else {
          rafId.current = null
        }
      }
    }

    rafId.current = requestAnimationFrame(tick)
  }, [applyMask])

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    targetX.current = ((e.clientX - rect.left) / rect.width)  * 100
    targetY.current = ((e.clientY - rect.top)  / rect.height) * 100
  }, [])

  const handleMouseEnter = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (rect) {
      // Snap current position to cursor so spotlight starts at cursor, not center
      const x = ((e.clientX - rect.left) / rect.width)  * 100
      const y = ((e.clientY - rect.top)  / rect.height) * 100
      currentX.current = x
      currentY.current = y
      targetX.current  = x
      targetY.current  = y
    }
    applyMask(currentX.current, currentY.current)

    hovering.current = true
    const el = hoverRef.current
    if (el) el.style.opacity = '1'
    startLoop()
  }, [applyMask, startLoop])

  const handleMouseLeave = useCallback(() => {
    hovering.current = false
    const el = hoverRef.current
    if (el) el.style.opacity = '0'
  }, [])

  // Cleanup rAF on unmount
  useEffect(() => {
    return () => {
      if (rafId.current !== null) cancelAnimationFrame(rafId.current)
    }
  }, [])

  // Touch: auto bloom cycle using opacity only
  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches
    if (!isTouch) return

    // Fix spotlight at sculpture focal point
    applyMask(66, 46)
    const el = hoverRef.current
    if (!el) return

    let alive = true
    let dir = 1
    let opacity = 0

    const step = () => {
      if (!alive) return
      opacity += dir * 0.004
      if (opacity >= 1)   { opacity = 1;   dir = -1 }
      if (opacity <= 0.0) { opacity = 0.0; dir =  1 }
      el.style.opacity = String(opacity.toFixed(3))
      requestAnimationFrame(step)
    }
    requestAnimationFrame(step)

    return () => { alive = false }
  }, [applyMask])

  return (
    <SceneShell sceneIndex={1} direction={direction}>

      {/* ── Two-layer reveal background ── */}
      <div
        ref={containerRef}
        className="absolute inset-0"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Layer 1 — base (no flowers), always visible */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:    `url(${IMG_BASE})`,
            backgroundSize:     'cover',
            backgroundPosition: 'center',
          }}
        />

        {/* Layer 2 — hover (with flowers), cursor-spotlight masked */}
        <div
          ref={hoverRef}
          className="absolute inset-0"
          style={{
            backgroundImage:    `url(${IMG_HOVER})`,
            backgroundSize:     'cover',
            backgroundPosition: 'center',
            opacity:            0,
            transition:         'opacity 0.9s cubic-bezier(0.25, 0.1, 0.25, 1)',
            WebkitMaskImage:    'radial-gradient(ellipse 0% 0% at 50% 50%, black 0%, transparent 1%)',
            maskImage:          'radial-gradient(ellipse 0% 0% at 50% 50%, black 0%, transparent 1%)',
          }}
        />
      </div>

      {/* ── Thin edge vignette — preserves original image tones ── */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            'radial-gradient(ellipse 90% 90% at 50% 50%, transparent 50%, rgba(5,4,3,0.58) 100%)',
        }}
      />

      {/* ── UI — left column, dark empty side of the image ── */}
      {/* pointer-events-none on the full-screen wrapper so mouse events
          reach the container div below; only interactive children re-enable it */}
      <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-center px-10 md:px-16 lg:px-24">
        <motion.div
          variants={blurFadeUpStagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6 max-w-sm pointer-events-auto"
        >
          <motion.div variants={blurFadeUpChild} className="flex items-center gap-4">
            <div className="aurelle-rule" />
            <span className="overline-text">PRIVATE SESSION</span>
          </motion.div>

          <motion.h1
            variants={blurFadeUpChild}
            className="heading-editorial-italic text-aurelle-ivory"
            style={{
              fontSize:      'clamp(2.4rem, 4.8vw, 4rem)',
              letterSpacing: '-0.01em',
              textShadow:    '0 2px 40px rgba(0,0,0,0.55)',
            }}
          >
            Welcome,<br />Sophia.
          </motion.h1>

          <motion.div variants={blurFadeUpChild}>
            <div className="aurelle-rule-long" />
          </motion.div>

          <motion.p
            variants={blurFadeUpChild}
            className="body-luxury"
            style={{ textShadow: '0 1px 20px rgba(0,0,0,0.5)' }}
          >
            Six pieces from the Maison&apos;s private archive have been selected for
            this evening. Each one presented in its own chamber — never before
            shown together.
          </motion.p>

          <motion.div
            variants={blurFadeUpChild}
            className="flex flex-col items-start gap-3 mt-2"
          >
            <GlassButton size="lg" onClick={nextScene}>
              Begin the Experience
            </GlassButton>
            <span className="overline-text opacity-30" style={{ fontSize: '0.55rem' }}>
              THE FIRST REVEAL BEGINS NOW
            </span>
          </motion.div>

          <motion.p
            variants={blurFadeUpChild}
            className="font-serif italic text-aurelle-ivory/20"
            style={{ fontSize: '0.72rem' }}
          >
            — Marguerite Lefebvre, Senior Jewellery Advisor
          </motion.p>
        </motion.div>
      </div>

    </SceneShell>
  )
}
