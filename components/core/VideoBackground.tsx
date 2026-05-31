'use client'

import {
  forwardRef,
  useRef,
  useImperativeHandle,
  useEffect,
  useState,
} from 'react'

export interface VideoBackgroundHandle {
  /**
   * Seek to `from` seconds, play until `to` seconds, then pause and call onComplete.
   * Safe to call while another segment is already playing — previous listener is cleaned up.
   */
  seekAndPlay: (from: number, to: number, onComplete: () => void) => void
  /** Pause immediately */
  pause: () => void
  /** Return true if a segment is currently playing */
  isPlaying: () => boolean
}

interface VideoBackgroundProps {
  /** Primary video src — can be local (/videos/…) or remote */
  src: string
  /** CSS gradient string used as a fallback behind / beneath the video */
  fallbackCss?: string
  className?: string
}

const VideoBackground = forwardRef<VideoBackgroundHandle, VideoBackgroundProps>(
  function VideoBackground({ src, fallbackCss, className = '' }, ref) {
    const videoRef    = useRef<HTMLVideoElement>(null)
    const cleanupRef  = useRef<(() => void) | null>(null)
    const playingRef  = useRef(false)
    const [videoReady, setVideoReady] = useState(false)
    const [videoError, setVideoError] = useState(false)

    useImperativeHandle(ref, () => ({
      seekAndPlay(from: number, to: number, onComplete: () => void) {
        // Clean up any in-flight segment
        cleanupRef.current?.()
        cleanupRef.current = null

        const video = videoRef.current
        if (!video || videoError) {
          console.warn('[VideoBackground] No video element or load error — calling onComplete immediately')
          onComplete()
          return
        }

        const handleTimeUpdate = () => {
          if (video.currentTime >= to) {
            cleanup()
            onComplete()
          }
        }

        const handleEnded = () => {
          cleanup()
          onComplete()
        }

        const cleanup = () => {
          video.removeEventListener('timeupdate', handleTimeUpdate)
          video.removeEventListener('ended', handleEnded)
          video.pause()
          playingRef.current = false
          cleanupRef.current = null
        }

        cleanupRef.current = cleanup

        video.currentTime = from
        video.addEventListener('timeupdate', handleTimeUpdate)
        video.addEventListener('ended', handleEnded)

        playingRef.current = true
        video.play().catch((err) => {
          console.warn('[VideoBackground] play() failed:', err)
          cleanup()
          onComplete()
        })
      },

      pause() {
        cleanupRef.current?.()
        cleanupRef.current = null
        videoRef.current?.pause()
      },

      isPlaying() {
        return playingRef.current
      },
    }))

    // Cleanup on unmount
    useEffect(() => {
      return () => {
        cleanupRef.current?.()
      }
    }, [])

    const defaultFallback =
      'radial-gradient(ellipse 60% 60% at 28% 42%, rgba(60,48,32,0.18) 0%, transparent 65%), #0a0806'

    return (
      <div className={`absolute inset-0 overflow-hidden ${className}`}>
        {/* Fallback — always beneath the video */}
        <div
          className="absolute inset-0"
          style={{ background: fallbackCss ?? defaultFallback }}
        />

        {/* Video element */}
        {!videoError && (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            src={src}
            muted
            playsInline
            preload="auto"
            onCanPlay={() => setVideoReady(true)}
            onError={() => {
              console.warn('[VideoBackground] Failed to load video:', src)
              setVideoError(true)
            }}
            // Prevent any default browser controls or interaction
            style={{ pointerEvents: 'none' }}
          />
        )}

        {/* Development warning overlay */}
        {videoError && process.env.NODE_ENV === 'development' && (
          <div className="absolute bottom-20 left-4 z-50 text-[10px] font-mono text-red-400/60 pointer-events-none">
            ⚠ Video failed to load: {src}
            <br />Place file at E:\web2\public\videos\room-01-intro.mp4
          </div>
        )}
      </div>
    )
  }
)

export default VideoBackground
