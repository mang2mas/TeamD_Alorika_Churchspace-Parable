import { useEffect, useRef, useState } from 'react'

// Show a loader only if the wait passes `delay` ms; once shown keep it `minShow` ms. No fake waiting.
export function useDelayedLoading(loading, delay = 300, minShow = 500) {
  const [visible, setVisible] = useState(false)
  const shownAt = useRef(0)
  useEffect(() => {
    let t
    if (loading && !visible) {
      t = setTimeout(() => { shownAt.current = Date.now(); setVisible(true) }, delay)
    } else if (!loading && visible) {
      const left = Math.max(0, minShow - (Date.now() - shownAt.current))
      t = setTimeout(() => setVisible(false), left)
    }
    return () => clearTimeout(t)
  }, [loading, visible, delay, minShow])
  return visible
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export function useReducedMotion() {
  const [r, setR] = useState(prefersReducedMotion)
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setR(m.matches)
    m.addEventListener?.('change', on)
    return () => m.removeEventListener?.('change', on)
  }, [])
  return r
}
