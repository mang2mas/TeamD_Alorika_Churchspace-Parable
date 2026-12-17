import { Link } from 'react-router-dom'

function Doc({ title, children }) {
  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <p className="inline-block rounded-full border border-amber/40 bg-amber/10 px-3 py-1 text-xs text-warn font-medium">Draft: to be reviewed before real members join</p>
      <h1 className="mt-3 font-serif text-3xl font-semibold text-fg">{title}</h1>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-fg/80">{children}</div>
      <p className="mt-8"><Link to="/" className="underline text-sm">Back to Sanctuary</Link></p>
    </main>
  )
}

export const Guidelines = () => (
  <Doc title="Community guidelines">
    <p>Parable is a safe place to ask honest questions about faith and life. Be kind. Encourage, do not mock.</p>
    <ul className="list-disc pl-5 space-y-1"><li>No bullying, shaming or name-calling.</li><li>Do not share other people's private details.</li><li>No private messaging and no meeting-up offers with strangers.</li><li>If you are in danger or thinking of hurting yourself, tell a trusted adult now.</li></ul>
    <p className="text-sage">A Filipino version will be added before launch.</p>
  </Doc>
)

export const Privacy = () => (
  <Doc title="Privacy notice">
    <p>The early version runs in demo mode and stores nothing about you on a server. Posts disappear when you refresh.</p>
    <p>The full notice (what we collect, who can see it, how to delete your data, parent or guardian rights under the Philippine Data Privacy Act) will be written before accounts open.</p>
  </Doc>
)

export const Terms = () => (
  <Doc title="Terms of use">
    <p>Parable is in early development and may change or break. By using it you agree to follow the community guidelines.</p>
    <p>Members under 18 will need a parent or guardian to agree to these terms. Full terms will be published before accounts open.</p>
  </Doc>
)
