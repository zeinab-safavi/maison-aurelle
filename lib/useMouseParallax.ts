'use client'

import { useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'

export function useMouseParallax(intensity = 10) {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const x = useSpring(rawX, { stiffness: 50, damping: 20 })
  const y = useSpring(rawY, { stiffness: 50, damping: 20 })

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      rawX.set(((e.clientX - cx) / cx) * intensity)
      rawY.set(((e.clientY - cy) / cy) * intensity)
    }
    window.addEventListener('mousemove', handle)
    return () => window.removeEventListener('mousemove', handle)
  }, [intensity, rawX, rawY])

  return { x, y }
}
