"use client"

import { cn } from "@/lib/utils"
import { Trophy, Music2, User } from "lucide-react"
import { useEffect, useState } from "react"

export interface Message {
  id: string
  content: string
  sender: "user" | "bot"
  timestamp: string
}

interface ChatMessagesProps {
  messages: Message[]
}

function MessageTime({ timestamp }: { timestamp: string }) {
  const [formattedTime, setFormattedTime] = useState<string>("")
  
  useEffect(() => {
    const date = new Date(timestamp)
    setFormattedTime(date.toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit' 
    }))
  }, [timestamp])
  
  if (!formattedTime) return null
  
  return <>{formattedTime}</>
}

export function ChatMessages({ messages }: ChatMessagesProps) {
  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
      {messages.map((message) => (
        <div
          key={message.id}
          className={cn(
            "flex gap-3 max-w-[85%] md:max-w-[75%]",
            message.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
          )}
        >
          {/* Avatar - SIN PASTEL, ahora con fútbol/música */}
          {message.sender === "bot" && (
            <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-green-600 to-blue-600 flex items-center justify-center shadow-lg">
              <div className="flex gap-0.5">
                <Trophy className="w-3.5 h-3.5 text-yellow-400" />
                <Music2 className="w-3.5 h-3.5 text-purple-300" />
              </div>
            </div>
          )}
          
          {/* Message Bubble */}
          <div
            className={cn(
              "px-4 py-3 rounded-2xl shadow-sm",
              message.sender === "user"
                ? "bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-br-md"
                : "bg-card border border-green-500/20 text-card-foreground rounded-bl-md"
            )}
          >
            <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">
              {message.content}
            </p>
            <p className={cn(
              "text-[10px] mt-2 opacity-70",
              message.sender === "user" ? "text-right text-green-100" : "text-left text-muted-foreground"
            )}>
              <MessageTime timestamp={message.timestamp} />
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

export function TypingIndicator() {
  return (
    <div className="flex gap-3 max-w-[85%] md:max-w-[75%] mr-auto px-4 md:px-6 pb-4">
      <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-green-600 to-blue-600 flex items-center justify-center shadow-lg">
        <div className="flex gap-0.5">
          <Trophy className="w-3.5 h-3.5 text-yellow-400" />
          <Music2 className="w-3.5 h-3.5 text-purple-300" />
        </div>
      </div>
      <div className="px-4 py-3 rounded-2xl rounded-bl-md bg-card border border-green-500/20">
        <div className="flex gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  )
}