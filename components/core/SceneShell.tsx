'use client'

import { motion } from 'framer-motion'
import { buildSceneVariants } from '@/lib/sceneTransitions'

interface SceneShellProps {
  children: React.ReactNode
  sceneIndex: number
  direction?: 1 | -1
  className?: string
}

export default function SceneShell({
  children,
  sceneIndex,
  direction = 1,
  className = '',
}: SceneShellProps) {
  const variants = buildSceneVariants(sceneIndex, direction)

  return (
    <motion.div
      className={`scene-shell ${className}`}
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      {children}
    </motion.div>
  )
}
