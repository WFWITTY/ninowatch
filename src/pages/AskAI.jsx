import { useState, useEffect, useRef } from 'react'
import {
  Sparkles,
  Send,
  Copy,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
  Plus,
  History,
  X,
  Info,
  AlertCircle,
} from 'lucide-react'
import { supabase } from '../lib/supabase'
import { welcomeText, suggestedQuestions } from '../data/aiAnswers'
import Toast from '../components/Toast'

function newChat() {
  return { id: `${Date.now()}-${Math.random()}`, title: 'New chat', messages: [] }
}

function shorten(text) {
  return text.length > 32 ? `${text.slice(0, 32)}...` : text
}

function Avatar() {
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lagoon text-white">
      <Sparkles size={16} aria-hidden="true" />
    </div>
  )
}

function Chips({ onPick, disabled }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {suggestedQuestions.map((q) => (
        <button
          key={q}
          type="button"
          disabled={disabled}
          onClick={() => onPick(q)}
          className="rounded-full border border-lagoon/40 bg-white px-3 py-2 text-left text-xs font-medium text-ocean transition hover:bg-lagoon hover:text-white disabled:opacity-50"
        >
          {q}
        </button>
      ))}
    </div>
  )
}

export default function AskAI() {
  const [initial] = useState(newChat)
  const [chats, setChats] = useState([initial])
  const [activeId, setActiveId] = useState(initial.id)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [error, setError] = useState(null)
  const [showHistory, setShowHistory] = useState(false)
  const [toast, setToast] = useState('')
  const listRef = useRef(null)

  const active = chats.find((c) => c.id === activeId)
  const showError = error && error.chatId === activeId

  useEffect(() => () => document.body.classList.remove('typing'), [])

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [active.messages.length, typing, error])

  function updateChat(id, change) {
    setChats((prev) => prev.map((c) => (c.id === id ? change(c) : c)))
  }

  function addMessage(chatId, message) {
    updateChat(chatId, (c) => ({
      ...c,
      title: c.messages.length === 0 && message.role === 'user' ? shorten(message.text) : c.title,
      messages: [...c.messages, { id: `${Date.now()}-${Math.random()}`, feedback: null, ...message }],
    }))
  }

  async function callAssistant(question, chatId, historyForApi) {
    setTyping(true)
    try {
      const { data, error: fnError } = await supabase.functions.invoke('ask-ai', {
        body: { message: question, history: historyForApi },
      })

      setTyping(false)

      if (fnError || !data?.reply) {
        setError({ question, chatId, historyForApi })
        return
      }

      addMessage(chatId, { role: 'assistant', text: data.reply })
    } catch (err) {
      console.log('Ask AI error', err)
      setTyping(false)
      setError({ question, chatId, historyForApi })
    }
  }

  function ask(question) {
    const q = question.trim()
    if (!q || typing) return
    setError(null)

    const historyForApi = active.messages
      .filter((m) => m.role === 'user' || m.role === 'assistant')
      .map((m) => ({ role: m.role, content: m.text }))

    addMessage(activeId, { role: 'user', text: q })
    setInput('')
    callAssistant(q, activeId, [...historyForApi, { role: 'user', content: q }])
  }

  function retry() {
    const { question, chatId, historyForApi } = error
    setError(null)
    callAssistant(question, chatId, historyForApi)
  }

  function startNewChat() {
    setShowHistory(false)
    if (active.messages.length === 0) return
    const chat = newChat()
    setChats((prev) => [chat, ...prev])
    setActiveId(chat.id)
    setError(null)
  }

  async function copyAnswer(m) {
    try {
      await navigator.clipboard.writeText(m.text)
      setToast('Answer copied')
    } catch {
      setToast('Could not copy')
    }
  }

  function rate(chatId, msgId, value) {
    updateChat(chatId, (c) => ({
      ...c,
      messages: c.messages.map((m) =>
        m.id === msgId ? { ...m, feedback: m.feedback === value ? null : value } : m
      ),
    }))
    setToast('Thanks for your feedback')
  }

  const actionClass =
    'inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium text-ink transition hover:bg-sand'

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold">Ask AI</h1>
          <p className="mt-1 text-sm">Ask questions about El Niño, weather and climate.</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setShowHistory(true)}
            className="flex items-center gap-1 rounded-full border border-ocean px-4 py-2 text-sm font-medium text-ocean md:hidden"
          >
            <History size={16} aria-hidden="true" />
            History
          </button>
          <button
            type="button"
            onClick={startNewChat}
            className="flex items-center gap-1 rounded-full bg-ocean px-4 py-2 text-sm font-medium text-white hover:bg-lagoon"
          >
            <Plus size={16} aria-hidden="true" />
            New chat
          </button>
        </div>
      </div>

      {showHistory && (
        <div className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={() => setShowHistory(false)} />
      )}

      <div className="mt-4 grid gap-4 md:grid-cols-[240px_1fr]">
        <aside
          aria-label="Chat history"
          className={`${
            showHistory ? 'fixed inset-y-0 left-0 z-50 w-72 overflow-y-auto p-4' : 'hidden'
          } bg-white shadow-xl md:static md:z-auto md:block md:h-[calc(100dvh-13rem)] md:w-auto md:overflow-y-auto md:rounded-2xl md:p-4 md:shadow-sm`}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Chat history</h2>
            <button
              type="button"
              onClick={() => setShowHistory(false)}
              aria-label="Close history"
              className="text-ink md:hidden"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <ul className="mt-3 space-y-2">
            {chats.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveId(c.id)
                    setShowHistory(false)
                  }}
                  aria-current={c.id === activeId}
                  className={`w-full rounded-xl px-3 py-2 text-left text-sm transition ${
                    c.id === activeId ? 'bg-lagoon/10 font-semibold text-ocean' : 'text-ink hover:bg-sand'
                  }`}
                >
                  {c.title}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <section className="flex h-[calc(100dvh-13rem)] min-h-[420px] flex-col rounded-2xl bg-white shadow-sm">
          <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
            {active.messages.length === 0 && (
              <div className="flex gap-2">
                <Avatar />
                <div className="max-w-[90%]">
                  <p className="rounded-2xl rounded-bl-sm bg-sand px-4 py-3 text-sm">{welcomeText}</p>
                  <Chips onPick={ask} disabled={typing} />
                </div>
              </div>
            )}

            {active.messages.map((m) =>
              m.role === 'user' ? (
                <div key={m.id} className="flex justify-end">
                  <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-ocean px-4 py-3 text-sm text-white">
                    {m.text}
                  </p>
                </div>
              ) : (
                <div key={m.id} className="flex gap-2">
                  <Avatar />
                  <div className="max-w-[90%]">
                    <div className="whitespace-pre-wrap rounded-2xl rounded-bl-sm bg-sand px-4 py-3 text-sm">
                      {m.text}
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-1">
                      <button type="button" onClick={() => copyAnswer(m)} className={actionClass}>
                        <Copy size={14} aria-hidden="true" />
                        Copy
                      </button>
                      <button
                        type="button"
                        onClick={() => rate(active.id, m.id, 'up')}
                        aria-pressed={m.feedback === 'up'}
                        aria-label="Helpful answer"
                        className={`${actionClass} ${m.feedback === 'up' ? 'bg-lagoon/10 text-lagoon' : ''}`}
                      >
                        <ThumbsUp size={14} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => rate(active.id, m.id, 'down')}
                        aria-pressed={m.feedback === 'down'}
                        aria-label="Not helpful answer"
                        className={`${actionClass} ${m.feedback === 'down' ? 'bg-warning/10 text-warning' : ''}`}
                      >
                        <ThumbsDown size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            )}

            {typing && (
              <div className="flex gap-2">
                <Avatar />
                <div
                  role="status"
                  aria-label="The assistant is typing"
                  className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-sand px-4 py-4"
                >
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="h-2 w-2 animate-bounce rounded-full bg-lagoon"
                      style={{ animationDelay: `${i * 150}ms` }}
                    />
                  ))}
                </div>
              </div>
            )}

            {showError && (
              <div role="alert" className="flex gap-2 rounded-2xl border border-warning/40 bg-warning/5 p-4">
                <AlertCircle className="mt-0.5 shrink-0 text-warning" size={20} aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-ocean">Something went wrong</p>
                  <p className="mt-1 text-sm">I could not get an answer just now. Please try again.</p>
                  <button
                    type="button"
                    onClick={retry}
                    className="mt-2 inline-flex items-center gap-1 rounded-full bg-ocean px-4 py-2 text-sm font-medium text-white hover:bg-lagoon"
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    Retry
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                ask(input)
              }}
              className="flex gap-2"
            >
              <label htmlFor="ai-input" className="sr-only">
                Ask a question about El Niño, weather or climate
              </label>
              <input
                id="ai-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onFocus={() => document.body.classList.add('typing')}
                onBlur={() => document.body.classList.remove('typing')}
                placeholder="Ask about El Niño, weather or climate"
                className="w-full rounded-full border border-slate-300 px-4 py-3 text-sm"
              />
              <button
                type="submit"
                disabled={typing || !input.trim()}
                aria-label="Send"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ocean text-white transition hover:bg-lagoon disabled:opacity-50"
              >
                <Send size={18} aria-hidden="true" />
              </button>
            </form>

            <p className="mt-2 flex gap-1 text-xs">
              <Info size={14} className="mt-0.5 shrink-0 text-lagoon" aria-hidden="true" />
              AI answers can be wrong. For emergencies, follow official local authorities.
            </p>

            <details className="mt-2 text-xs">
              <summary className="cursor-pointer font-medium text-lagoon">Sources and limits</summary>
              <div className="mt-2 space-y-1">
                <p>
                  This assistant uses a general purpose AI model. It does not have live weather data unless
                  you share it in your question, and its answers are general information, not official
                  forecasts.
                </p>
                <p>
                  For official forecasts, use the Nigerian Meteorological Agency (NiMet).
                </p>
              </div>
            </details>
          </div>
        </section>
      </div>

      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  )
}