import ComingSoon, { demoBtn } from '../components/ComingSoon.jsx'

const STEPS = ['Tell us what you want help with', 'Your church leader suggests a group mentor', 'Meet in a group, with leaders present']
const MENTORS = [
  { n: 'Ate Rina (sample)', t: 'Doubt · Prayer', c: 'Sample Church A' },
  { n: 'Kuya Paolo (sample)', t: 'Relationships · Anxiety', c: 'Sample Church B' },
]

export default function Mentorship() {
  return (
    <ComingSoon title="Mentorship" blurb="Guidance from trusted believers in your church. Safety comes first, so this stays closed until adult screening and group-only rules are ready.">
      <ol className="grid sm:grid-cols-3 gap-3 mb-5">
        {STEPS.map((s, i) => (
          <li key={s} className="rounded-xl bg-card border border-line p-4 text-sm"><span className="text-accent font-semibold">{i + 1}.</span> {s}</li>
        ))}
      </ol>
      <div className="grid sm:grid-cols-2 gap-3">
        {MENTORS.map((m) => (
          <div key={m.n} className="rounded-xl bg-card border border-line p-4">
            <p className="font-serif text-fg">{m.n}</p>
            <p className="text-xs text-sage mt-1">{m.t} · {m.c}</p>
            <button className={`${demoBtn} mt-3`}>Ask to join group</button>
          </div>
        ))}
      </div>
    </ComingSoon>
  )
}
