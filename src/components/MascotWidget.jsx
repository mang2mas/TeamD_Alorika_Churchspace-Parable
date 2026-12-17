import { useMemo, useState } from 'react'
import { X } from 'lucide-react'
import { matches, FAQS } from '../utils/search.js'
import idle from '../assets/mascot-idle.svg'
import { MASCOT_NAME } from '../config.js'

export default function MascotWidget({ items, onFilter, onOpen }) {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const hits = useMemo(() => (q.trim() ? items.filter((i) => matches(i, q)) : []), [items, q])
  const threads = hits.filter((i) => i.type === 'question').slice(0, 3)
  const topics = [...new Set(hits.map((i) => i.topic))].slice(0, 3)
  const go = (fn) => { fn(); setOpen(false) }

  return (
    <>
      {open && (
        <div role="dialog" aria-label={`Ask ${MASCOT_NAME}, topic finder`} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
          className="pop fixed bottom-36 sm:bottom-24 right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] sm:w-96 rounded-2xl bg-card border border-line shadow-card overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-line">
            <p className="font-serif text-fg">Ask {MASCOT_NAME}</p>
            <button onClick={() => setOpen(false)} aria-label="Close"><X size={16} /></button>
          </div>
          <div className="p-4 flex flex-col gap-4 max-h-[50vh] overflow-y-auto">
            <input autoFocus aria-label="Describe what is on your mind" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try: finances, worship, friends, doubt..."
              className="w-full rounded-full bg-fg/5 border border-line px-4 py-2 text-sm placeholder:text-sage/60 focus:outline-none focus:border-emerald" />
            {!q.trim() && <p className="text-sm text-sage">Type a concern and I will point you to the right questions and threads.</p>}
            {q.trim() && !hits.length && <p className="text-sm text-sage">No matches yet. Try a simpler word, or post your question.</p>}
            {topics.length > 0 && (
              <div>
                <p className="text-xs text-sage mb-2">Suggested questions</p>
                <div className="flex flex-col gap-2">
                  {topics.map((t) => (
                    <button key={t} onClick={() => go(() => onFilter(t))} className="text-left rounded-full border border-emerald/40 bg-emerald/10 text-accent text-sm px-3 py-1.5 hover:bg-emerald/20">{FAQS[t]}</button>
                  ))}
                </div>
              </div>
            )}
            {threads.length > 0 && (
              <div>
                <p className="text-xs text-sage mb-2">Related threads</p>
                <div className="flex flex-col gap-2">
                  {threads.map((t) => (
                    <button key={t.id} onClick={() => go(() => onOpen(t.id))} className="text-left rounded-xl bg-fg/5 border border-line p-3 hover:border-emerald/40">
                      <p className="font-serif text-sm text-fg leading-snug">{t.title}</p>
                      <p className="text-xs text-sage mt-1">{t.topic}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      <button onClick={() => setOpen((o) => !o)} aria-label={`Ask ${MASCOT_NAME}, topic finder`} aria-expanded={open}
        className="group fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 grid place-items-center h-16 w-16 rounded-2xl bg-card border border-line shadow-card hover:border-emerald/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald">
        <img src={idle} alt="" className="h-14 w-14 object-contain" />
        <span className="pointer-events-none absolute right-[72px] whitespace-nowrap rounded-full bg-black/80 px-3 py-1 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity">Ask {MASCOT_NAME} • Topic Finder</span>
      </button>
    </>
  )
}
