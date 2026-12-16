import { useEffect, useRef, useState } from 'react'
import './chat.css'

const API_BASE = import.meta.env.VITE_API_BASE || '/.netlify/functions'
// Use the tall editor when the full introduction and expanded panel fit together.
const roomyDesktop = window.matchMedia('(orientation: landscape) and (min-height: 87.5rem)')

function Chat() {
  const [turns, setTurns] = useState([])
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState('')
  const [error, setError] = useState('')
  const [expanded, setExpanded] = useState(roomyDesktop.matches)
  const empty = !turns.length && !pending && !error
  const panel = useRef(null)
  const log = useRef(null)
  const input = useRef(null)
  const request = useRef(null)

  useEffect(() => {
    function fitPanel() { setExpanded(roomyDesktop.matches) }
    roomyDesktop.addEventListener('change', fitPanel)
    return () => roomyDesktop.removeEventListener('change', fitPanel)
  }, [])

  useEffect(() => () => request.current?.abort(), [])
  useEffect(() => {
    if (!log.current) return
    const last = log.current.lastElementChild
    const offset = pending ? last.previousElementSibling.offsetTop : last.offsetTop
    log.current.scrollTop = Math.max(0, offset - 12)
  }, [turns, pending])

  useEffect(() => {
    if (expanded || pending) panel.current.scrollIntoView({ block: 'nearest' })
  }, [expanded, pending])

  function reset() {
    request.current?.abort()
    request.current = null
    setTurns([])
    setDraft('')
    setError('')
    setExpanded(roomyDesktop.matches)
    setPending('')
    input.current.focus()
  }

  async function ask(event) {
    event.preventDefault()
    const question = draft.trim()
    if (!question || request.current) return
    const controller = new AbortController()
    request.current = controller
    const timer = setTimeout(() => controller.abort(), 22000)
    setError('')
    setPending(question)
    setDraft('')
    try {
      const response = await fetch(`${API_BASE}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          userInput: question,
          history: turns.slice(-3).map(({ question, answer }) => ({ question, answer })),
          store: false,
        }),
      })
      if (!response.ok) throw new Error('Chat unavailable')
      const { message, source } = await response.json()
      if (!message?.trim()) throw new Error('Empty reply')
      if (request.current === controller) {
        setTurns(previous => [...previous, { question, answer: message, source }])
      }
    } catch {
      if (request.current !== controller) return
      setDraft(question)
      setError('Couldn’t reach Gabe AI. Try sending your question again.')
    } finally {
      clearTimeout(timer)
      if (request.current === controller) {
        request.current = null
        setPending('')
      }
    }
  }

  return (
    <aside ref={panel} id="gabe-ai" data-empty={empty} className={`gabe-ai${expanded ? ' expanded' : ''}`} aria-label="Gabe AI">
      <div className="chat-header">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 3c1 7 2 8 8 9-6 1-7 2-8 9-1-7-2-8-8-9 6-1 7-2 8-9Zm9-1v6m-3-3h6"/>
        </svg>
        <h2><span>Gabe AI</span></h2>
        <button type="button" onClick={reset} title="New chat" aria-label="New chat">
          <svg width="19" height="19" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 10h14M10 3v14"/></svg>
        </button>
        <button type="button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}
          aria-label={expanded ? 'Collapse chat' : 'Expand chat'} title={expanded ? 'Collapse chat' : 'Expand chat'}>
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
            <path d={expanded ? 'M2 7h5V2m6 0v5h5m0 6h-5v5m-6 0v-5H2' : 'M2 7V2h5m6 0h5v5m0 6v5h-5m-6 0H2v-5'}/>
          </svg>
        </button>
      </div>
      {empty ? (
        <p className="chat-intro">
          <strong>I’m Gabe’s AI assistant.</strong>
          Ask me about his professional experience, projects, hobbies, or interests.
        </p>
      ) : (
        <div className="chat-log" ref={log} role="log" aria-label="Conversation" tabIndex={0}>
          {turns.map(({ question, answer, source }, i) => (
            <div key={i}>
              <p className="chat-question">{question}</p>
              <p><strong>{source === 'portfolio' ? 'Portfolio answer' : 'Gabe AI'}</strong> {answer}</p>
            </div>
          ))}
          {pending && <><p className="chat-question">{pending}</p><p role="status">Thinking…</p></>}
          {error && <p role="alert">{error}</p>}
        </div>
      )}
      <form onSubmit={ask}>
        <input type="text" ref={input} maxLength={500} readOnly={!!pending} value={draft}
          onChange={event => setDraft(event.target.value)} aria-label="Ask anything about Gabe" placeholder="Ask anything about Gabe" autoComplete="off" />
        <button type="submit" aria-label="Send question" disabled={!draft.trim() || !!pending}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 20V4m-7 7 7-7 7 7"/>
          </svg>
        </button>
      </form>
    </aside>
  )
}

export default Chat
