'use client'

import { useEffect, useRef, useCallback } from 'react'

interface UseScrollNavigationOptions {
  onNext: () => void
  onPrev: () => void
  disabled?: boolean
  lockDuration?: number  // ms to lock after a scene change
  threshold?: number     // accumulated delta before triggering
}

/**
 * Intercepts wheel, keyboard arrow, and touch events.
 * Triggers onNext/onPrev with a lock to prevent multi-fire per gesture.
 * Ignores events originating from internally-scrollable elements.
 */
export function useScrollNavigation({
  onNext,
  onPrev,
  disabled = false,
  lockDuration = 900,
  threshold = 60,
}: UseScrollNavigationOptions) {
  const locked     = useRef(false)
  const accDelta   = useRef(0)
  const touchStart = useRef(0)

  const tryNavigate = useCallback(
    (direction: 1 | -1) => {
      if (locked.current || disabled) return
      locked.current = true
      accDelta.current = 0

      if (direction > 0) onNext()
      else onPrev()

      setTimeout(() => {
        locked.current = false
      }, lockDuration)
    },
    [disabled, lockDuration, onNext, onPrev]
  )

  useEffect(() => {
    if (disabled) return

    const isInternalScroll = (e: WheelEvent | TouchEvent): boolean => {
      let el = e.target as HTMLElement | null
      while (el && el !== document.body) {
        const { overflowY } = window.getComputedStyle(el)
        const canScroll = overflowY === 'auto' || overflowY === 'scroll'
        if (canScroll && el.scrollHeight > el.clientHeight) {
          // Element has a real scroll range — let it scroll naturally
          if (el.scrollTop > 0 && el.scrollTop < el.scrollHeight - el.clientHeight) {
            return true
          }
          // At the boundary — allow scene change if scrolling in the boundary direction
          return false
        }
        el = el.parentElement
      }
      return false
    }

    const handleWheel = (e: WheelEvent) => {
      if (isInternalScroll(e)) return
      e.preventDefault()

      if (locked.current) return

      accDelta.current += e.deltaY

      if (Math.abs(accDelta.current) >= threshold) {
        tryNavigate(accDelta.current > 0 ? 1 : -1)
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault()
        tryNavigate(1)
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault()
        tryNavigate(-1)
      }
    }

    const handleTouchStart = (e: TouchEvent) => {
      touchStart.current = e.touches[0].clientY
    }

    const handleTouchEnd = (e: TouchEvent) => {
      if (isInternalScroll(e)) return
      const delta = touchStart.current - e.changedTouches[0].clientY
      if (Math.abs(delta) > 40) {
        tryNavigate(delta > 0 ? 1 : -1)
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [disabled, threshold, tryNavigate])
}
