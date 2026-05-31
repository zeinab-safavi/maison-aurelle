'use client'

interface BackgroundVideoProps {
  /** Video source — local (/videos/…) or remote */
  src: string
  /** CSS gradient shown behind/beneath the video as a fallback */
  fallbackCss?: string
  className?: string
}

/**
 * Simple full-screen looping video background.
 * Autoplay · loop · muted · playsInline · object-cover.
 * No controls, no imperative handle, no playback state.
 */
export default function BackgroundVideo({
  src,
  fallbackCss,
  className = '',
}: BackgroundVideoProps) {
  const defaultFallback =
    'radial-gradient(ellipse 60% 60% at 28% 42%, rgba(60,48,32,0.18) 0%, transparent 65%), #0a0806'

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Fallback gradient — always rendered beneath the video */}
      <div
        className="absolute inset-0"
        style={{ background: fallbackCss ?? defaultFallback }}
      />

      {/* Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={src}
        autoPlay
        loop
        muted
        playsInline
        style={{ pointerEvents: 'none' }}
        onError={() => console.warn('[BackgroundVideo] Failed to load:', src)}
      />
    </div>
  )
}
