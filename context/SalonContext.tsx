'use client'

import React, { createContext, useContext, useState, useCallback } from 'react'

export type MoodId = 'gala-evening' | 'bridal-heritage' | 'modern-minimal' | 'collectors-archive'

interface SalonState {
  activeSceneIndex: number
  direction: 1 | -1
  selectedMood: MoodId | null
  selectedProduct: string | null
  appointmentSubmitted: boolean
  advisorMessageGenerated: boolean
}

interface SalonContextValue extends SalonState {
  goToScene: (index: number) => void
  nextScene: () => void
  prevScene: () => void
  setMood: (mood: MoodId) => void
  setProduct: (id: string) => void
  setAppointmentSubmitted: () => void
  setAdvisorMessageGenerated: () => void
}

const SalonContext = createContext<SalonContextValue | null>(null)

export function SalonProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SalonState>({
    activeSceneIndex: 0,
    direction: 1,
    selectedMood: null,
    selectedProduct: null,
    appointmentSubmitted: false,
    advisorMessageGenerated: false,
  })

  const goToScene = useCallback((index: number) => {
    setState(s => ({
      ...s,
      direction: index >= s.activeSceneIndex ? 1 : -1,
      activeSceneIndex: Math.max(0, Math.min(7, index)),
    }))
  }, [])

  const nextScene = useCallback(() => {
    setState(s => ({
      ...s,
      direction: 1,
      activeSceneIndex: Math.min(7, s.activeSceneIndex + 1),
    }))
  }, [])

  const prevScene = useCallback(() => {
    setState(s => ({
      ...s,
      direction: -1,
      activeSceneIndex: Math.max(0, s.activeSceneIndex - 1),
    }))
  }, [])

  const setMood = useCallback((mood: MoodId) => {
    setState(s => ({ ...s, selectedMood: mood }))
  }, [])

  const setProduct = useCallback((id: string) => {
    setState(s => ({ ...s, selectedProduct: id }))
  }, [])

  const setAppointmentSubmitted = useCallback(() => {
    setState(s => ({ ...s, appointmentSubmitted: true }))
  }, [])

  const setAdvisorMessageGenerated = useCallback(() => {
    setState(s => ({ ...s, advisorMessageGenerated: true }))
  }, [])

  return (
    <SalonContext.Provider
      value={{
        ...state,
        goToScene,
        nextScene,
        prevScene,
        setMood,
        setProduct,
        setAppointmentSubmitted,
        setAdvisorMessageGenerated,
      }}
    >
      {children}
    </SalonContext.Provider>
  )
}

export function useSalon() {
  const ctx = useContext(SalonContext)
  if (!ctx) throw new Error('useSalon must be used within SalonProvider')
  return ctx
}
