import { Component } from 'react'
import idle from '../assets/mascot-idle.svg'
import { MASCOT_NAME } from '../config.js'

export default class ErrorBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  componentDidCatch(error, info) { console.error('Parable error:', error, info) } // Phase 4: send to error monitoring
  render() {
    if (!this.state.error) return this.props.children
    return (
      <div role="alert" className="min-h-screen grid place-items-center bg-canvas px-6 text-center">
        <div className="max-w-sm">
          <img src={idle} alt="" className="mx-auto w-40" />
          <h1 className="mt-4 font-serif text-2xl font-semibold text-fg">Something went wrong</h1>
          <p className="mt-2 text-sm text-sage">{MASCOT_NAME} tripped over something. Your drafts are safe to retry. Please reload the page.</p>
          <button onClick={() => location.assign('/')} className="mt-5 rounded-full bg-emerald text-[#071917] font-semibold px-5 py-2">Back to home</button>
        </div>
      </div>
    )
  }
}
