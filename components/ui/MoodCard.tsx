'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import type { MoodDefinition } from '@/data/moods'

interface MoodCardProps {
  mood: MoodDefinition
  selected: boolean
  onSelect: () => void
}

export default function MoodCard({ mood, selected, onSelect }: MoodCardProps) {
  const [spotPos, setSpotPos] = useState({ x: 50, y: 50 })
  const [hovered, setHovered] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const r = cardRef.current.getBoundingClientRect()
    setSpotPos({
      x: ((e.clientX - r.left) / r.width)  * 100,
      y: ((e.clientY - r.top)  / r.height) * 100,
    })
  }

  return (
    <div
      ref={cardRef}
      className="relative overflow-hidden cursor-pointer"
      style={{ background: '#0a0806' }}
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── Photo ── */}
      {mood.image && (
        <motion.div
          className="absolute inset-0"
          animate={{ scale: hovered ? 1.04 : 1 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ willChange: 'transform' }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mood.image}
            alt=""
            draggable={false}
            className="w-full h-full object-cover select-none"
            style={{ pointerEvents: 'none', display: 'block' }}
          />
        </motion.div>
      )}

      {/* Fallback gradient when no image */}
      {!mood.image && (
        <div className="absolute inset-0" style={{ background: mood.gradientCss }} />
      )}

      {/* ── Dark overlay — lifts heavily on hover to reveal photo ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(
            to bottom,
            rgba(0,0,0,0.52) 0%,
            rgba(0,0,0,0.28) 50%,
            rgba(0,0,0,0.78) 100%
          )`,
        }}
        animate={{ opacity: hovered ? 0.4 : 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      />

      {/* ── Cursor spotlight shimmer ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 55% 55% at ${spotPos.x}% ${spotPos.y}%, rgba(255,250,240,0.13) 0%, transparent 70%)`,
        }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* ── Subtle texture ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.12,
          backgroundImage: `repeating-linear-gradient(
            135deg,
            rgba(245,240,232,0.04) 0px,
            rgba(245,240,232,0.04) 1px,
            transparent 1px,
            transparent 20px
          )`,
        }}
      />

      {/* ── Overline ── */}
      <div className="absolute top-7 left-7 flex items-center gap-3 z-10 pointer-events-none">
        <div className="aurelle-rule" />
        <span className="overline-text" style={{ opacity: 0.75 }}>{mood.subtitle}</span>
      </div>

      {/* ── Large initial watermark ── */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
        style={{ opacity: 0.05 }}
      >
        <span
          className="heading-editorial select-none text-aurelle-ivory"
          style={{ fontSize: 'clamp(80px, 12vw, 150px)' }}
        >
          {mood.title.charAt(0)}
        </span>
      </div>

      {/* ── Bottom text ── */}
      <div className="absolute bottom-0 left-0 right-0 p-7 z-10 pointer-events-none">
        <h3
          className="heading-editorial text-aurelle-ivory mb-1.5"
          style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.85rem)' }}
        >
          {mood.title}
        </h3>
        <p className="body-luxury text-aurelle-ivory/50 text-xs leading-relaxed max-w-[22ch]">
          {mood.description}
        </p>
      </div>

      {/* ── Selected border glow ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-20"
        animate={{
          opacity:   selected ? 1 : 0,
          boxShadow: selected
            ? `inset 0 0 0 1.5px ${mood.accentColor}, 0 0 40px rgba(0,0,0,0.4)`
            : 'inset 0 0 0 0px transparent',
        }}
        transition={{ duration: 0.4 }}
      />

      {/* ── Selected checkmark ── */}
      {selected && (
        <motion.div
          className="absolute top-4 right-4 w-5 h-5 rounded-full flex items-center justify-center z-30"
          style={{ background: mood.accentColor, border: `1px solid ${mood.textAccent}` }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: 'backOut' }}
        >
          <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
            <path d="M1 3L3 5L7 1" stroke={mood.textAccent} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      )}
    </div>
  )
}
