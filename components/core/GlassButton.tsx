'use client'

import { motion } from 'framer-motion'

interface GlassButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  className?: string
  type?: 'button' | 'submit'
}

export default function GlassButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  type = 'button',
}: GlassButtonProps) {
  const base =
    'inline-flex items-center justify-center tracking-[0.22em] uppercase font-sans font-light cursor-pointer transition-all duration-300 select-none'

  const sizes = {
    sm: 'px-6 py-2.5 text-[0.6rem]',
    md: 'px-8 py-3.5 text-[0.65rem]',
    lg: 'px-10 py-4 text-[0.7rem]',
  }

  const variants = {
    primary:
      'glass text-aurelle-ivory hover:bg-white/[0.07] hover:border-white/[0.14]',
    ghost:
      'bg-transparent border border-aurelle-ivory/20 text-aurelle-ivory/60 hover:text-aurelle-ivory/90 hover:border-aurelle-ivory/35',
  }

  const disabledStyles = disabled
    ? 'opacity-30 cursor-not-allowed pointer-events-none'
    : ''

  return (
    <motion.button
      type={type}
      onClick={disabled ? undefined : onClick}
      className={`${base} ${sizes[size]} ${variants[variant]} ${disabledStyles} ${className}`}
      whileHover={disabled ? {} : { scale: 1.015 }}
      whileTap={disabled ? {} : { scale: 0.985 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {children}
    </motion.button>
  )
}
