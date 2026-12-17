import ComingSoon, { demoBtn } from '../components/ComingSoon.jsx'

const QUEUE = [
  { r: 'Reported: unkind reply (sample)', t: '"Sample text of a reported reply."', u: false },
  { r: 'Urgent review: help-seeking words (sample)', t: '"Sample post held back for a leader to read first."', u: true },
]

export default function Moderation() {
  return (
    <ComingSoon title="Moderation" status="Leaders only, coming soon" blurb="Reported and held-back posts land here for a trusted adult to review. Every action is logged.">
      <div className="flex flex-col gap-3">
        {QUEUE.map((q) => (
          <div key={q.r} className={`rounded-xl bg-card border p-4 ${q.u ? 'border-amber/60' : 'border-line'}`}>
            <p className="text-xs text-warn font-medium">{q.r}</p>
            <p className="font-serif text-sm text-fg mt-1">{q.t}</p>
            <div className="mt-3 flex flex-wrap gap-2">{['Hide', 'Restore', 'Warn', 'Suspend'].map((a) => <button key={a} className={demoBtn}>{a}</button>)}</div>
          </div>
        ))}
      </div>
    </ComingSoon>
  )
}
