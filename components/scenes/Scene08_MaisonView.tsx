'use client'

import { motion } from 'framer-motion'
import SceneShell from '@/components/core/SceneShell'
import GlassButton from '@/components/core/GlassButton'
import { useSalon } from '@/context/SalonContext'
import { PRODUCTS } from '@/data/products'

interface Props { direction?: 1 | -1 }

export default function Scene08_MaisonView({ direction = 1 }: Props) {
  const { selectedProduct, appointmentSubmitted, goToScene } = useSalon()
  const product = PRODUCTS.find(p => p.id === selectedProduct)

  return (
    <SceneShell sceneIndex={7} direction={direction}>

      {/* Background — very dark with a single warm uplight */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 65% 50% at 50% 0%, rgba(42,33,20,0.28) 0%, transparent 60%),
            #09070504
          `,
          backgroundColor: '#090705',
        }}
      />

      {/* Faint large watermark — fills the void */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        style={{ opacity: 0.028 }}
      >
        <span
          className="heading-editorial text-aurelle-ivory"
          style={{ fontSize: 'clamp(6rem, 18vw, 16rem)', letterSpacing: '0.16em', whiteSpace: 'nowrap' }}
        >
          AURELLE
        </span>
      </div>

      {/* ── Centre content ── */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-8 z-10">
        <motion.div
          className="flex flex-col items-center text-center gap-7"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >

          {/* Overline with flanking rules */}
          <div className="flex items-center gap-5">
            <div style={{ width: '48px', height: '1px', background: 'rgba(245,240,232,0.16)' }} />
            <span className="overline-text" style={{ opacity: 0.38 }}>MAISON AURELLE · EST. 1947</span>
            <div style={{ width: '48px', height: '1px', background: 'rgba(245,240,232,0.16)' }} />
          </div>

          {/* Headline */}
          <h2
            className="heading-editorial text-aurelle-ivory"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', letterSpacing: '-0.01em', lineHeight: 1.08 }}
          >
            The salon
            <br />
            <span className="heading-editorial-italic">remains open.</span>
          </h2>

          {/* Piece reference — appears once a product has been seen */}
          {product && (
            <motion.p
              className="font-serif italic text-aurelle-ivory/35"
              style={{ fontSize: 'clamp(0.82rem, 1.4vw, 0.98rem)', letterSpacing: '0.01em' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              You spent time with{' '}
              <span className="text-aurelle-ivory/55">{product.name}</span>.
            </motion.p>
          )}

          {/* Thin vertical rule */}
          <div style={{ width: '1px', height: '52px', background: 'rgba(245,240,232,0.10)' }} />

          {/* CTA block */}
          {!appointmentSubmitted ? (
            <div className="flex flex-col items-center gap-3">
              <GlassButton size="lg" onClick={() => goToScene(6)}>
                Reserve a Private Viewing
              </GlassButton>
              <button
                onClick={() => goToScene(3)}
                className="overline-text transition-opacity duration-300"
                style={{ opacity: 0.22 }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.5')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '0.22')}
              >
                Return to the gallery
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-3">
                <div style={{ width: '20px', height: '1px', background: 'rgba(245,240,232,0.2)' }} />
                <span className="overline-text" style={{ opacity: 0.55 }}>Appointment Requested</span>
                <div style={{ width: '20px', height: '1px', background: 'rgba(245,240,232,0.2)' }} />
              </div>
              <p
                className="font-serif italic text-aurelle-ivory/35"
                style={{ fontSize: '0.88rem' }}
              >
                Marguerite will be in touch within 24 hours.
              </p>
              <button
                onClick={() => goToScene(3)}
                className="overline-text mt-2 transition-opacity duration-300"
                style={{ opacity: 0.22 }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.5')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '0.22')}
              >
                Return to the gallery
              </button>
            </div>
          )}

        </motion.div>
      </div>

    </SceneShell>
  )
}
