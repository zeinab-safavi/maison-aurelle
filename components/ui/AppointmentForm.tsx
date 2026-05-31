'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { blurFadeUpChild, blurFadeUpStagger } from '@/lib/animations'
import GlassButton from '@/components/core/GlassButton'
import { useSalon } from '@/context/SalonContext'
import { PRODUCTS } from '@/data/products'

export default function AppointmentForm() {
  const { appointmentSubmitted, setAppointmentSubmitted, selectedProduct } = useSalon()
  const product = PRODUCTS.find(p => p.id === selectedProduct)

  const [form, setForm] = useState({ name: '', contact: '', location: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setAppointmentSubmitted()
  }

  return (
    <AnimatePresence mode="wait">
      {!appointmentSubmitted ? (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          className="w-full space-y-5"
          variants={blurFadeUpStagger}
          initial="hidden"
          animate="visible"
        >
          {/* Piece context — pre-filled, read-only */}
          {product && (
            <motion.div variants={blurFadeUpChild}>
              <label className="label-text block mb-2">Piece of Interest</label>
              <div
                className="px-4 py-3 border border-aurelle-ivory/[0.08]"
                style={{ background: 'rgba(245,240,232,0.02)' }}
              >
                <span
                  className="font-serif italic text-aurelle-ivory/55"
                  style={{ fontSize: '0.88rem' }}
                >
                  {product.name}
                </span>
                <span
                  className="font-sans text-aurelle-ivory/25 ml-3"
                  style={{ fontSize: '0.65rem', letterSpacing: '0.12em' }}
                >
                  {product.category.toUpperCase()}
                </span>
              </div>
            </motion.div>
          )}

          {/* Name */}
          <motion.div variants={blurFadeUpChild}>
            <label className="label-text block mb-2">Your Name</label>
            <input
              className="glass-input"
              placeholder="Sophia Laurent"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              required
            />
          </motion.div>

          {/* Contact */}
          <motion.div variants={blurFadeUpChild}>
            <label className="label-text block mb-2">Email or Phone</label>
            <input
              className="glass-input"
              placeholder="For Marguerite to reach you"
              value={form.contact}
              onChange={e => setForm(f => ({ ...f, contact: e.target.value }))}
              required
            />
          </motion.div>

          {/* Location */}
          <motion.div variants={blurFadeUpChild}>
            <label className="label-text block mb-2">Preferred Location</label>
            <select
              className="glass-input"
              value={form.location}
              onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
            >
              <option value="">Advisor will suggest</option>
              <option value="paris">Paris — Rue Saint-Honoré</option>
              <option value="london">London — Mayfair</option>
              <option value="ny">New York — Upper East Side</option>
              <option value="dubai">Dubai — DIFC</option>
              <option value="private">Private — Any Location</option>
            </select>
          </motion.div>

          <motion.div variants={blurFadeUpChild} className="pt-1">
            <GlassButton type="submit" size="md" className="w-full justify-center">
              Request Private Viewing
            </GlassButton>
          </motion.div>

          <motion.p
            variants={blurFadeUpChild}
            className="overline-text text-center"
            style={{ opacity: 0.3 }}
          >
            Strictly private · No obligation
          </motion.p>
        </motion.form>

      ) : (
        <motion.div
          key="thankyou"
          className="text-center py-10 px-4"
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        >
          <div className="flex items-center justify-center gap-5 mb-8">
            <div className="aurelle-rule-long" />
            <div className="w-1.5 h-1.5 rounded-full bg-aurelle-ivory/30" />
            <div className="aurelle-rule-long" />
          </div>

          <h3
            className="heading-editorial-italic text-aurelle-ivory mb-4"
            style={{ fontSize: '1.55rem' }}
          >
            Thank you, Sophia.
          </h3>

          <p
            className="font-serif text-aurelle-ivory/45 max-w-xs mx-auto"
            style={{ fontSize: '0.9rem', lineHeight: 1.85 }}
          >
            Marguerite will be in touch within 24 hours to confirm your private viewing.
          </p>

          {form.location && (
            <p
              className="overline-text mt-6"
              style={{ opacity: 0.38 }}
            >
              {LOCATION_LABELS[form.location] ?? form.location}
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const LOCATION_LABELS: Record<string, string> = {
  paris:   'Paris — Rue Saint-Honoré',
  london:  'London — Mayfair',
  ny:      'New York — Upper East Side',
  dubai:   'Dubai — DIFC',
  private: 'Private Viewing',
}
