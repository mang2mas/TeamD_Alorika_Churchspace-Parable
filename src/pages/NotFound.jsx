import { Link } from 'react-router-dom'
import idle from '../assets/mascot-idle.svg'
import { MASCOT_NAME } from '../config.js'

export default function NotFound({ title = 'We could not find that page', note }) {
  return (
    <main className="max-w-md mx-auto px-4 py-20 text-center">
      <img src={idle} alt="" className="mx-auto w-40" />
      <h1 className="mt-4 font-serif text-2xl font-semibold text-fg">{title}</h1>
      <p className="mt-2 text-sm text-sage">{note || `${MASCOT_NAME} looked everywhere. The link may be old or mistyped.`}</p>
      <Link to="/" className="mt-6 inline-block rounded-full bg-emerald text-[#071917] font-semibold px-5 py-2">Back to Sanctuary</Link>
    </main>
  )
}
