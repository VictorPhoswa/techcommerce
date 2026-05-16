"use client"

import { useState } from "react"
import { MessageCircle, X, Send, Phone, Mail } from "lucide-react"
import emailjs from "emailjs-com"

type Tab = "chat" | "contact" | "request"

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<Tab>("chat")
  const [messages, setMessages] = useState<{ role: "bot" | "user"; text: string }[]>([
    { role: "bot", text: "Hi! How can we help you today?" },
  ])
  const [input, setInput] = useState("")
  const [request, setRequest] = useState({ name: "", email: "", phone: "", message: "" })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const sendChat = () => {
    const text = input.trim()
    if (!text) return
    setMessages((m) => [
      ...m,
      { role: "user", text },
      { role: "bot", text: "Thanks! Use Request to send details or Contact for our form." },
    ])
    setInput("")
  }

  const submitRequest = async () => {
    if (!request.name.trim() || !request.email.trim() || !request.message.trim()) return
    setSending(true)
    try {
      await emailjs.send(
        "service_qkz5rud",
        "template_cvl7qoc",
        {
          to_name: "Victor",
          from_name: request.name,
          from_email: request.email,
          message: request.message,
          phone_number: request.phone,
          to_email: "Victorphoswa@gmail.com",
        },
        "TDr_tiCDwB3gCED_w",
      )
      setSent(true)
      setRequest({ name: "", email: "", phone: "", message: "" })
    } finally {
      setSending(false)
    }
  }

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
    setOpen(false)
  }

  return (
    <>
      <button
        type="button"
        aria-label="Open chat"
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition hover:scale-105 hover:bg-primary/90"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-7 w-7" />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-[60] flex w-[min(100vw-2rem,380px)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
          <div className="border-b border-border bg-primary px-4 py-3 text-primary-foreground">
            <p className="font-semibold">Techcommerce Assistant</p>
            <p className="text-xs opacity-90">Chat, contact, or place a request</p>
          </div>

          <div className="flex border-b border-border text-sm">
            {(["chat", "contact", "request"] as Tab[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`flex-1 px-2 py-2 capitalize ${tab === t ? "bg-muted font-medium text-foreground" : "text-muted-foreground"}`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex max-h-72 min-h-[200px] flex-col p-3">
            {tab === "chat" && (
              <>
                <div className="flex-1 space-y-2 overflow-y-auto text-sm">
                  {messages.map((m, i) => (
                    <div
                      key={i}
                      className={`rounded-lg px-3 py-2 ${m.role === "user" ? "ml-8 bg-primary/10 text-foreground" : "mr-8 bg-muted text-muted-foreground"}`}
                    >
                      {m.text}
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex gap-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendChat()}
                    placeholder="Type a message..."
                    className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm"
                  />
                  <button type="button" onClick={sendChat} className="rounded-lg bg-primary p-2 text-primary-foreground">
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}

            {tab === "contact" && (
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>Reach us directly:</p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-primary" /> support@techcommerce.site
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-primary" /> +27 (76) 196 1643
                </p>
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="w-full rounded-lg bg-primary py-2 text-primary-foreground"
                >
                  Open contact form
                </button>
              </div>
            )}

            {tab === "request" && (
              <div className="space-y-2 text-sm">
                {sent ? (
                  <p className="text-green-600">Request sent. We will get back to you soon.</p>
                ) : (
                  <>
                    <input
                      placeholder="Name"
                      value={request.name}
                      onChange={(e) => setRequest((r) => ({ ...r, name: e.target.value }))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2"
                    />
                    <input
                      placeholder="Email"
                      value={request.email}
                      onChange={(e) => setRequest((r) => ({ ...r, email: e.target.value }))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2"
                    />
                    <input
                      placeholder="Phone"
                      value={request.phone}
                      onChange={(e) => setRequest((r) => ({ ...r, phone: e.target.value }))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2"
                    />
                    <textarea
                      placeholder="Your request"
                      rows={3}
                      value={request.message}
                      onChange={(e) => setRequest((r) => ({ ...r, message: e.target.value }))}
                      className="w-full resize-none rounded-lg border border-border bg-background px-3 py-2"
                    />
                    <button
                      type="button"
                      disabled={sending}
                      onClick={submitRequest}
                      className="w-full rounded-lg bg-primary py-2 text-primary-foreground disabled:opacity-60"
                    >
                      {sending ? "Sending..." : "Submit request"}
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
