import { Link } from 'react-router-dom'
import { Hammer } from 'lucide-react'
import idle from '../assets/mascot-idle.svg'

// Shared shell for features that are not live yet. `children` is a non-functional demo of how it will work.
export default function ComingSoon({ title, status = 'Under development', blurb, demoNote = 'Preview with made-up sample data. Nothing here is real or saves yet.', children }) {
  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <div className="text-center">
        <img src={idle} alt="" className="mx-auto w-28" />
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-amber/40 bg-amber/10 px-3 py-1 text-xs text-warn font-medium"><Hammer size={12} /> {status}</p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-fg">{title}</h1>
        {blurb && <p className="mt-2 text-sm text-sage max-w-md mx-auto">{blurb}</p>}
      </div>
      {children && (
        <section aria-label="Preview of how this will work" className="mt-8 rounded-2xl border-2 border-dashed border-line p-4 sm:p-6">
          <p className="mb-4 text-xs text-sage text-center">{demoNote}</p>
          <fieldset disabled className="m-0 border-0 p-0 min-w-0">{children}</fieldset>
        </section>
      )}
      <div className="mt-8 text-center"><Link to="/" className="rounded-full border border-line px-5 py-2 text-sm hover:bg-fg/5">Back to Sanctuary</Link></div>
    </main>
  )
}

export const demoBtn = 'rounded-full border border-line px-4 py-1.5 text-sm text-sage cursor-not-allowed opacity-70'
export const demoField = 'w-full rounded-xl bg-fg/5 border border-line px-4 py-2.5 text-sm text-sage'
