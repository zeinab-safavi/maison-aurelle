'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useMouseParallax } from '@/lib/useMouseParallax'

interface BackgroundLayerProps {
  imagePath?: string
  placeholderCss: string
  parallax?: boolean
  intensity?: number
  className?: string
  children?: React.ReactNode
}

export default function BackgroundLayer({
  imagePath,
  placeholderCss,
  parallax = false,
  intensity = 8,
  className = '',
  children,
}: BackgroundLayerProps) {
  const [imageError, setImageError] = useState(false)
  const { x, y } = useMouseParallax(parallax ? intensity : 0)

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* CSS gradient — always rendered as base layer */}
      <div
        className="absolute inset-0"
        style={{ background: placeholderCss }}
      />

      {/* Image layer — only rendered if imagePath provided and no error */}
      {imagePath && !imageError && (
        <motion.div
          className="absolute inset-0"
          style={parallax ? { x, y, scale: 1.06 } : {}}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imagePath}
            alt=""
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
            style={{ display: 'block' }}
          />
        </motion.div>
      )}

      {/* Overlay to ensure readability of UI above */}
      <div className="absolute inset-0 bg-gradient-to-t from-aurelle-black/80 via-transparent to-aurelle-black/30" />

      {children && (
        <div className="absolute inset-0 z-10">{children}</div>
      )}
    </div>
  )
}
