'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import GlassButton from '@/components/core/GlassButton'
import type { ProductData } from '@/data/products'

interface ProductFrameProps {
  product: ProductData
  size?: 'featured' | 'standard' | 'small'
  perspective?: boolean
  style?: React.CSSProperties
  onViewStory?: () => void
  showButton?: boolean
}

export default function ProductFrame({
  product,
  size = 'standard',
  style,
  onViewStory,
  showButton = true,
}: ProductFrameProps) {
  const [imageError, setImageError] = useState(false)
  const [hovered, setHovered] = useState(false)

  const heights = {
    featured: 'h-full',
    standard: 'h-full',
    small: 'h-full',
  }

  return (
    <motion.div
      className={`relative overflow-hidden ${heights[size]} product-frame-glow cursor-pointer`}
      style={style}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.015 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* Background: image or luxury placeholder */}
      <div className="absolute inset-0">
        {!imageError ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.imagePath}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
            />
            <div className="absolute inset-0 bg-aurelle-black/30" />
          </>
        ) : (
          /* Luxury placeholder frame */
          <div
            className="w-full h-full flex flex-col items-center justify-center"
            style={{
              background: `
                radial-gradient(ellipse at 50% 30%, rgba(50,42,30,0.4) 0%, rgba(10,8,6,1) 70%),
                repeating-linear-gradient(
                  45deg,
                  rgba(245,240,232,0.012) 0px,
                  rgba(245,240,232,0.012) 1px,
                  transparent 1px,
                  transparent 12px
                )
              `,
            }}
          >
            {/* Category overline */}
            <span className="overline-text mb-4 opacity-40">{product.category}</span>
            {/* Product name in large serif */}
            <span
              className="heading-editorial text-center px-4 text-aurelle-ivory/50"
              style={{
                fontSize: size === 'featured' ? '1.25rem' : size === 'standard' ? '0.95rem' : '0.75rem',
                lineHeight: 1.3,
              }}
            >
              {product.name}
            </span>
          </div>
        )}
      </div>

      {/* Spotlight hover overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 40%, rgba(255,250,240,0.06) 0%, transparent 65%)',
        }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Bottom caption bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 p-4"
        style={{
          background:
            'linear-gradient(to top, rgba(10,8,6,0.92) 0%, rgba(10,8,6,0.6) 60%, transparent 100%)',
        }}
        animate={{ opacity: hovered || size === 'featured' ? 1 : 0.75 }}
        transition={{ duration: 0.3 }}
      >
        <p
          className="heading-editorial text-aurelle-ivory mb-0.5"
          style={{
            fontSize: size === 'featured' ? '1.05rem' : size === 'standard' ? '0.82rem' : '0.7rem',
          }}
        >
          {product.name}
        </p>
        {size !== 'small' && (
          <p
            className="font-serif italic text-aurelle-ivory/40"
            style={{ fontSize: '0.7rem' }}
          >
            {product.poeticLine}
          </p>
        )}

        {showButton && onViewStory && (
          <motion.div
            className="mt-3"
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 4 }}
            transition={{ duration: 0.3 }}
          >
            <GlassButton
              size="sm"
              onClick={onViewStory}
            >
              View Story
            </GlassButton>
          </motion.div>
        )}
      </motion.div>

      {/* Outer frame border */}
      <div className="absolute inset-0 border border-aurelle-ivory/[0.06] pointer-events-none" />
    </motion.div>
  )
}
