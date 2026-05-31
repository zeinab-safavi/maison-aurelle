'use client'

import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { glassPanelReveal } from '@/lib/animations'
import GlassButton from '@/components/core/GlassButton'
import { useSalon } from '@/context/SalonContext'
import { MOOD_LABELS } from '@/data/moods'
import { PRODUCTS } from '@/data/products'

interface AdvisorLetterProps {
  onGenerate: () => void
}

export default function AdvisorLetter({ onGenerate }: AdvisorLetterProps) {
  const { advisorMessageGenerated, selectedMood, selectedProduct, setAdvisorMessageGenerated } =
    useSalon()
  const messageRef = useRef<HTMLParagraphElement>(null)

  const moodLabel   = selectedMood ? MOOD_LABELS[selectedMood] : 'your chosen aesthetic'
  const product     = PRODUCTS.find(p => p.id === selectedProduct)
  const productName = product?.name ?? 'the collection'

  const followUpMessage =
    `Dear Sophia,\n\nI would be pleased to arrange a private viewing at your convenience — ` +
    `I have set aside time Thursday evening in Paris or Saturday morning in London.\n\n` +
    `— Marguerite Lefebvre`

  const handleGenerate = () => {
    setAdvisorMessageGenerated()
    onGenerate()
  }

  // Typewriter on follow-up message reveal
  useEffect(() => {
    if (!advisorMessageGenerated || !messageRef.current) return
    const runTypewriter = async () => {
      const { gsap } = await import('gsap')
      const el = messageRef.current
      if (!el) return
      const text = el.textContent ?? ''
      el.innerHTML = text
        .split('')
        .map(c => `<span style="opacity:0">${c === '\n' ? '\n' : c}</span>`)
        .join('')
      gsap.to(el.querySelectorAll('span'), {
        opacity:  1,
        duration: 0.02,
        stagger:  0.014,
        ease:     'none',
        delay:    0.3,
      })
    }
    runTypewriter()
  }, [advisorMessageGenerated])

  return (
    <div className="w-full max-w-lg mx-auto">

      {/* ── Advisor card ── */}
      <motion.div
        className="glass p-10 md:p-12 relative"
        variants={glassPanelReveal}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="aurelle-rule" />
          <span className="overline-text">PRIVATE NOTE</span>
          <div className="aurelle-rule" />
        </div>

        {/* Salutation */}
        <p
          className="font-serif italic text-aurelle-ivory/80 mb-5"
          style={{ fontSize: '1rem', lineHeight: 1.7 }}
        >
          Dear Sophia,
        </p>

        {/* Body — one paragraph, personal, concise */}
        <p
          className="font-serif text-aurelle-ivory/60"
          style={{ fontSize: '0.9rem', lineHeight: 1.9 }}
        >
          Your time with{' '}
          <span className="italic">{productName}</span>{' '}
          speaks to a refined and deliberate eye. I have reserved several
          complementary pieces from our private archive — not yet in public
          circulation — that I believe will interest you greatly.
        </p>

        {/* Divider */}
        <div
          className="my-7"
          style={{ width: '40px', height: '1px', background: 'rgba(245,240,232,0.14)' }}
        />

        {/* Signature */}
        <p
          className="font-serif italic text-aurelle-ivory/35"
          style={{ fontSize: '0.8rem' }}
        >
          — Marguerite Lefebvre
          <span
            className="not-italic font-sans block mt-0.5"
            style={{ fontSize: '0.58rem', letterSpacing: '0.16em', opacity: 0.6 }}
          >
            SENIOR JEWELLERY ADVISOR · MAISON AURELLE
          </span>
        </p>

        {/* Corner mark */}
        <div
          className="absolute top-4 right-4 w-5 h-5 opacity-[0.07]"
          style={{
            background: 'linear-gradient(135deg, rgba(245,240,232,0.9) 0%, transparent 100%)',
            clipPath: 'polygon(100% 0%, 100% 100%, 0% 0%)',
          }}
        />
      </motion.div>

      {/* ── CTA or generated follow-up ── */}
      {!advisorMessageGenerated ? (
        <motion.div
          className="mt-6 flex flex-col items-center gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <GlassButton onClick={handleGenerate}>
            Prepare a Follow-up Message
          </GlassButton>
          <span className="overline-text" style={{ opacity: 0.22 }}>
            Marguerite will send it within the hour
          </span>
        </motion.div>
      ) : (
        <motion.div
          className="glass mt-5 p-8"
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="aurelle-rule" />
            <span className="overline-text">FOLLOW-UP PREPARED</span>
          </div>
          <p
            ref={messageRef}
            className="font-serif text-aurelle-ivory/65 whitespace-pre-line"
            style={{ fontSize: '0.88rem', lineHeight: 1.9 }}
          >
            {followUpMessage}
          </p>
        </motion.div>
      )}
    </div>
  )
}
