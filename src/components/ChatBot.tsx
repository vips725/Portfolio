import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { MessageCircle, Send, Sparkles, X } from "lucide-react"

type Msg = { role: "user" | "assistant"; content: string }

const SUGGESTIONS = [
  "Who is Vipul?",
  "Show his projects",
  "Internship experience?",
  "Contact links",
]

const GREETING: Msg = {
  role: "assistant",
  content:
    "Hi! I'm Vipul's portfolio assistant. Ask me who he is, what he builds, his projects, or how to hire him.",
}

/** Turn bare URLs / emails in bot replies into clickable links. */
function linkify(text: string) {
  const parts = text.split(/(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+)/g)
  return parts.map((part, i) =>
    /^(https?:\/\/|[\w.+-]+@)/.test(part) ? (
      <a
        key={i}
        href={part.startsWith("http") ? part : `mailto:${part}`}
        target={part.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        className="font-medium break-all text-violet-400 underline decoration-violet-400/40 underline-offset-2 hover:decoration-violet-400"
      >
        {part.replace(/^https?:\/\//, "")}
      </a>
    ) : (
      <span key={i}>{part}</span>
    ),
  )
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Msg[]>([GREETING])
  const [input, setInput] = useState("")
  const [busy, setBusy] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messages, busy, open])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  async function send(text: string) {
    const q = text.trim()
    if (!q || busy) return
    const next: Msg[] = [...messages, { role: "user", content: q }]
    setMessages(next)
    setInput("")
    setBusy(true)
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(1) }),
      })
      const data = await res.json().catch(() => ({}))
      setMessages([
        ...next,
        {
          role: "assistant",
          content:
            data.reply ??
            "Sorry, something went wrong. You can reach Vipul at vipsviper2@gmail.com",
        },
      ])
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content:
            "Sorry, I couldn't connect. You can reach Vipul at vipsviper2@gmail.com",
        },
      ])
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="clay fixed right-3 bottom-[calc(5.75rem+env(safe-area-inset-bottom))] left-3 z-50 flex h-[min(520px,calc(100dvh-8rem))] flex-col overflow-hidden sm:right-6 sm:left-auto sm:w-[370px]"
            role="dialog"
            aria-label="Ask about Vipul"
          >
            <div className="flex items-center gap-3 px-5 pt-4 pb-3">
              <span className="clay-green flex h-9 w-9 shrink-0 items-center justify-center !rounded-2xl">
                <Sparkles className="h-4.5 w-4.5" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-[Syne] text-[15px] leading-tight font-bold text-white">
                  Ask about Vipul
                </p>
                <p className="text-xs text-neutral-400">
                  Projects · experience · hiring
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="clay-chip flex h-11 w-11 shrink-0 items-center justify-center text-neutral-300 transition hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="clay-well mx-3 flex-1 space-y-3 overflow-y-auto px-4 py-4"
              aria-live="polite"
            >
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={m.role === "user" ? "flex justify-end" : "flex justify-start"}
                >
                  <div
                    className={
                      m.role === "user"
                        ? "clay-green max-w-[85%] !rounded-[20px] !rounded-br-md px-4 py-2.5 text-sm leading-relaxed font-medium"
                        : "clay-sm max-w-[88%] !rounded-[20px] !rounded-bl-md px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap text-neutral-200"
                    }
                  >
                    {m.role === "assistant" ? linkify(m.content) : m.content}
                  </div>
                </motion.div>
              ))}
              {busy && (
                <div className="flex justify-start" aria-label="Assistant is typing">
                  <div className="clay-sm flex items-center gap-1.5 !rounded-[20px] !rounded-bl-md px-4 py-3">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="h-1.5 w-1.5 rounded-full bg-violet-400"
                        animate={reduce ? {} : { y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {messages.length <= 1 && (
              <div className="flex flex-wrap gap-2 px-4 pt-3">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="clay-chip inline-flex min-h-11 items-center px-3.5 py-2 text-xs font-medium text-neutral-200 transition hover:text-violet-400"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <form
              className="flex items-center gap-2 px-3 py-3"
              onSubmit={(e) => {
                e.preventDefault()
                send(input)
              }}
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask something about Vipul…"
                aria-label="Ask something about Vipul"
                className="clay-well min-w-0 flex-1 !rounded-full px-4 py-3 text-base text-white outline-none sm:text-sm placeholder:text-neutral-500 focus:ring-1 focus:ring-violet-400/60"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label="Send message"
                className="clay-green flex h-11 w-11 shrink-0 items-center justify-center transition disabled:opacity-40"
              >
                <Send className="h-4 w-4" aria-hidden />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat about Vipul" : "Open chat: ask about Vipul"}
        aria-expanded={open}
        whileHover={reduce ? undefined : { scale: 1.06 }}
        whileTap={reduce ? undefined : { scale: 0.94 }}
        className="clay-green fixed right-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 flex h-14 w-14 items-center justify-center sm:right-6"
      >
        {open ? (
          <X className="h-6 w-6" aria-hidden />
        ) : (
          <MessageCircle className="h-6 w-6" aria-hidden />
        )}
        {!open && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[9px] font-bold text-black shadow">
            AI
          </span>
        )}
      </motion.button>
    </>
  )
}
