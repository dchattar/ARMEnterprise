'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Send, MessageSquare, User, Clock, Loader2 } from 'lucide-react'
import styles from './ChatWindow.module.css'

interface Message {
  id: string
  content: string
  senderId: string
  senderName: string
  createdAt: string
}

interface ChatWindowProps {
  conversationId?: string
  relatedQuotationId?: string
  recipientId?: string // Required if conversationId is missing to start a new chat
  currentUserId: string
  title?: string
}

export function ChatWindow({ 
  conversationId: initialConversationId, 
  relatedQuotationId, 
  recipientId,
  currentUserId,
  title = 'Negotiation' 
}: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [conversationId, setConversationId] = useState(initialConversationId)
  const [inputValue, setInputValue] = useState('')
  const [loading, setLoading] = useState(false)
  const [sending, setSending] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Fetch messages
  const fetchMessages = async () => {
    if (!conversationId) return
    try {
      const res = await fetch(`/api/messages?conversationId=${conversationId}`)
      const data = await res.json()
      if (Array.isArray(data)) {
        setMessages(data)
      }
    } catch (err) {
      console.error('Failed to fetch messages:', err)
    }
  }

  // Initial fetch and polling
  useEffect(() => {
    if (conversationId) {
      setLoading(true)
      fetchMessages().finally(() => setLoading(false))
      
      const interval = setInterval(fetchMessages, 5000) // Poll every 5s
      return () => clearInterval(interval)
    }
  }, [conversationId])

  // Scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim() || sending) return

    setSending(true)
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversationId,
          content: inputValue.trim(),
          relatedQuotationId,
          recipientId,
        }),
      })

      const newMessage = await res.json()
      if (newMessage.id) {
        setInputValue('')
        if (!conversationId) {
          setConversationId(newMessage.conversationId)
        }
        await fetchMessages()
      }
    } catch (err) {
      console.error('Failed to send message:', err)
    } finally {
      setSending(false)
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <MessageSquare size={16} className="text-accent" />
        <h4 className={styles.title}>{title}</h4>
      </div>

      <div className={styles.messageList} ref={scrollRef}>
        {loading ? (
          <div className={styles.empty}>
            <Loader2 className="animate-spin text-accent" />
            <p>Loading messages...</p>
          </div>
        ) : messages.length === 0 ? (
          <div className={styles.empty}>
            <MessageSquare size={32} className="text-disabled mb-2" />
            <p>Start a negotiation regarding this quote.</p>
          </div>
        ) : (
          messages.map((m) => {
            const isMe = m.senderId === currentUserId
            return (
              <div 
                key={m.id} 
                className={`${styles.messageWrapper} ${isMe ? styles.myMessage : styles.theirMessage}`}
              >
                {!isMe && <div className={styles.avatar}>{m.senderName[0]}</div>}
                <div className={styles.bubble}>
                  {!isMe && <p className={styles.sender}>{m.senderName}</p>}
                  <p className={styles.content}>{m.content}</p>
                  <p className={styles.time}>
                    {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            )
          })
        )}
      </div>

      <form className={styles.inputArea} onSubmit={handleSend}>
        <input
          type="text"
          placeholder="Type your message..."
          className={styles.input}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={sending}
        />
        <button 
          type="submit" 
          className={styles.sendBtn} 
          disabled={!inputValue.trim() || sending}
        >
          {sending ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
        </button>
      </form>
    </div>
  )
}
