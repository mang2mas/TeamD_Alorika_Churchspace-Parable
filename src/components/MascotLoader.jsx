import loadingGif from '../assets/mascot-loading.gif'
import idle from '../assets/mascot-idle.svg'
import { useReducedMotion, useDelayedLoading } from '../utils/useDelayedLoading.js'

// Preload so the first show is instant. Safe to call more than once.
export const preloadLoader = () => { const i = new Image(); i.src = loadingGif }

// The visual. Mount it while waiting; or use <Loading when={bool}> to get the 300ms/500ms timing.
export default function MascotLoader({ label = 'Loading', size = 96, className = '' }) {
  const reduced = useReducedMotion()
  return (
    <div role="status" aria-live="polite" className={`flex flex-col items-center gap-2 ${className}`}>
      <img src={reduced ? idle : loadingGif} alt="" width={size} height={size} style={{ width: size, height: size, objectFit: 'contain' }} />
      <span className="sr-only">{label}…</span>
      <span aria-hidden="true" className="text-xs text-sage">{label}…</span>
    </div>
  )
}

// Shows nothing for the first 300 ms of a wait, then the mascot for at least 500 ms.
export function Loading({ when, label, size, className }) {
  const show = useDelayedLoading(when)
  return show ? <MascotLoader label={label} size={size} className={className} /> : null
}

// Full-area version for route/page waits.
export function PageLoader({ label = 'Loading' }) {
  return <div className="min-h-[50vh] grid place-items-center"><Loading when label={label} size={112} /></div>
}
