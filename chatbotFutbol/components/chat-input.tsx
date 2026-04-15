"use client"

import { useState, FormEvent, KeyboardEvent } from "react"
import { Send } from "lucide-react"

interface ChatInputProps {
  onSendMessage: (message: string) => void
  disabled?: boolean
}

export function ChatInput({ onSendMessage, disabled }: ChatInputProps) {
  const [message, setMessage] = useState("")

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (message.trim() && !disabled) {
      onSendMessage(message.trim())
      setMessage("")
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="p-4 md:p-6 border-t border-green-500/30 bg-gradient-to-r from-green-900/50 to-blue-900/50 backdrop-blur-sm">
      <form onSubmit={handleSubmit} className="flex gap-3 items-end">
        <div className="flex-1 relative">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Escribe tu mensaje sobre fútbol o música..."
            disabled={disabled}
            rows={1}
            className="w-full px-5 py-3.5 bg-gray-900/50 border border-green-500/30 rounded-full resize-none
                     text-white placeholder:text-gray-400
                     focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent
                     disabled:opacity-50 disabled:cursor-not-allowed
                     text-sm md:text-base transition-all duration-200
                     max-h-32 overflow-y-auto"
            style={{ 
              minHeight: '52px',
              height: 'auto'
            }}
            onInput={(e) => {
              const target = e.target as HTMLTextAreaElement
              target.style.height = 'auto'
              target.style.height = Math.min(target.scrollHeight, 128) + 'px'
            }}
          />
        </div>
        <button
          type="submit"
          disabled={!message.trim() || disabled}
          className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full 
                   bg-gradient-to-r from-green-600 to-blue-600 text-white
                   flex items-center justify-center
                   hover:opacity-90 hover:scale-105 active:scale-95
                   disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
                   transition-all duration-200 shadow-lg hover:shadow-xl"
          aria-label="Enviar mensaje"
        >
          <Send className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </form>
      <p className="text-center text-xs text-green-300/70 mt-3">
        Presiona Enter para enviar o Shift+Enter para nueva línea
      </p>
    </div>
  )
}