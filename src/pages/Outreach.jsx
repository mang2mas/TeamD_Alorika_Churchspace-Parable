import { CalendarDays, MapPin } from 'lucide-react'
import ComingSoon, { demoBtn } from '../components/ComingSoon.jsx'

const EVENTS = [
  { t: 'Feeding program (sample)', d: 'Sat, 9:00 AM', w: 'Sample Church A', n: 14 },
  { t: 'Community clean-up (sample)', d: 'Sun, 2:00 PM', w: 'Sample Barangay Hall', n: 9 },
  { t: 'School supplies drive (sample)', d: 'Next Sat, 10:00 AM', w: 'Sample Church B', n: 22 },
]

export default function Outreach() {
  return (
    <ComingSoon title="Outreach" blurb="Service days your church youth can organize and join together.">
      <div className="flex flex-col gap-3">
        {EVENTS.map((e) => (
          <div key={e.t} className="rounded-xl bg-card border border-line p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-serif text-fg">{e.t}</p>
              <p className="text-xs text-sage mt-1 flex flex-wrap gap-x-3"><span className="flex items-center gap-1"><CalendarDays size={12} />{e.d}</span><span className="flex items-center gap-1"><MapPin size={12} />{e.w}</span><span>{e.n} going</span></p>
            </div>
            <button className={demoBtn}>I'm going</button>
          </div>
        ))}
      </div>
    </ComingSoon>
  )
}
