import { lazy, Suspense, useMemo, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import BottomNav from './components/BottomNav.jsx'
import MasonryFeed from './components/MasonryFeed.jsx'
import ReaderModal from './components/ReaderModal.jsx'
import ComposerModal from './components/ComposerModal.jsx'
import MascotWidget from './components/MascotWidget.jsx'
import { PageLoader } from './components/MascotLoader.jsx'
import NotFound from './pages/NotFound.jsx'
import { initialItems, AI_TAKEAWAYS, seedMedia } from './data/seedData.js'
import { matches } from './utils/search.js'
import { useTheme } from './utils/theme.js'

const Mentorship = lazy(() => import('./pages/Mentorship.jsx'))
const Outreach = lazy(() => import('./pages/Outreach.jsx'))
const Moderation = lazy(() => import('./pages/Moderation.jsx'))
const Login = lazy(() => import('./pages/Account.jsx').then((m) => ({ default: m.Login })))
const Signup = lazy(() => import('./pages/Account.jsx').then((m) => ({ default: m.Signup })))
const Profile = lazy(() => import('./pages/Account.jsx').then((m) => ({ default: m.Profile })))
const Guidelines = lazy(() => import('./pages/Legal.jsx').then((m) => ({ default: m.Guidelines })))
const Privacy = lazy(() => import('./pages/Legal.jsx').then((m) => ({ default: m.Privacy })))
const Terms = lazy(() => import('./pages/Legal.jsx').then((m) => ({ default: m.Terms })))

export const FILTERS = ['All', 'Freedom Wall Q&A', 'Articles & Reels', 'Unanswered', 'Doubt', 'Prayer', 'Relationships', 'Anxiety', 'Sunday Recap']

function passesFilter(item, f) {
  if (f === 'All') return true
  if (f === 'Freedom Wall Q&A') return item.type === 'question'
  if (f === 'Articles & Reels') return item.type === 'media'
  if (f === 'Unanswered') return item.type === 'question' && item.status === 'unanswered'
  return item.topic === f
}

// Stable wrapper so the feed (and any half-typed reply) is not remounted on every state change.
function WithId({ render }) { const { id } = useParams(); return render(id) }

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const [items, setItems] = useState(initialItems)
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [composer, setComposer] = useState(false)
  const [toast, setToast] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2200) }
  const visible = useMemo(() => items.filter((i) => passesFilter(i, filter) && matches(i, search)), [items, filter, search])
  const media = items.filter((i) => i.type === 'media')

  const openPost = (id) => navigate(`/post/${id}`)
  const closePost = () => (location.key !== 'default' ? navigate(-1) : navigate('/', { replace: true }))
  const goFeed = (f) => { setFilter(f); navigate('/') }

  const toggleHelpful = (id) =>
    setItems((xs) => xs.map((x) => (x.id === id ? { ...x, helped: !x.helped, helpful: x.helpful + (x.helped ? -1 : 1) } : x)))

  const addReply = (id, text) =>
    setItems((xs) => xs.map((x) => (x.id === id
      ? { ...x, status: 'answered', comments: [...x.comments, { id: 'c' + Date.now(), author: 'Demo user', text, time: 'Just now' }] }
      : x)))

  const publish = ({ title, body, topic, anonymous }) => {
    const post = {
      id: 'q' + Date.now(), type: 'question', author: anonymous ? 'Anonymous Youth' : 'Demo user', church: 'Calamba',
      status: 'unanswered', time: 'Just now', title, body, topic, ai: AI_TAKEAWAYS[topic], helpful: 0, helped: false, comments: [],
    }
    setItems((xs) => [post, ...xs]); setFilter('All'); setSearch(''); setComposer(false); navigate('/'); showToast('Posted (demo: not saved after refresh)')
  }

  const share = async (item) => {
    try { await navigator.clipboard.writeText(`${window.location.origin}/post/${item.id}`) } catch { /* clipboard may be blocked */ }
    showToast('Link copied to share')
  }

  const renderSanctuary = (id) => {
    const openItem = id ? items.find((i) => i.id === id) : null
    return (
      <>
        <div className="border-b border-line">
          <div className="max-w-6xl mx-auto px-4 py-3 flex gap-2 overflow-x-auto no-scrollbar">
            {FILTERS.map((f) => (
              <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
                className={`shrink-0 rounded-full px-4 py-1.5 text-sm border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald ${filter === f ? 'bg-emerald text-[#071917] border-emerald font-medium' : 'border-line text-fg/70 hover:bg-fg/5'}`}>
                {f}
              </button>
            ))}
          </div>
        </div>
        {id && !openItem ? <NotFound title="That post is not here" note="It may have been removed, or this demo restarted (posts are not saved yet)." />
          : <MasonryFeed items={visible} onOpen={openPost} onHelpful={toggleHelpful} onShare={share} />}
        {openItem && (
          <ReaderModal item={openItem} media={media.length ? media : seedMedia} onClose={closePost}
            onReply={addReply} onHelpful={toggleHelpful} onShare={share} onOpen={openPost} />
        )}
      </>
    )
  }

  const isFeed = location.pathname === '/' || location.pathname.startsWith('/post/')

  return (
    <div className="min-h-screen bg-canvas pb-16 sm:pb-0">
      <Navbar showSearch={isFeed} search={search} setSearch={setSearch} onCompose={() => setComposer(true)} theme={theme} onToggleTheme={toggleTheme} />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<WithId render={renderSanctuary} />} />
          <Route path="/post/:id" element={<WithId render={renderSanctuary} />} />
          <Route path="/mentorship" element={<Mentorship />} />
          <Route path="/outreach" element={<Outreach />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/moderation" element={<Moderation />} />
          <Route path="/guidelines" element={<Guidelines />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <footer className="max-w-6xl mx-auto px-4 py-6 text-xs text-sage flex flex-wrap gap-x-4 gap-y-1">
        <span>Parable v0.1 · early development</span>
        <Link to="/guidelines" className="underline">Guidelines</Link><Link to="/privacy" className="underline">Privacy</Link><Link to="/terms" className="underline">Terms</Link>
      </footer>
      {composer && <ComposerModal onClose={() => setComposer(false)} onPublish={publish} />}
      <MascotWidget items={items} onFilter={goFeed} onOpen={openPost} />
      <BottomNav />
      {toast && (
        <div role="status" className="pop fixed bottom-24 sm:bottom-6 left-1/2 -translate-x-1/2 z-[60] rounded-full bg-emerald text-[#071917] text-sm font-medium px-5 py-2 shadow-lg">{toast}</div>
      )}
    </div>
  )
}
