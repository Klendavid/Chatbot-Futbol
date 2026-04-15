"use client";

import { useState, useRef, useEffect } from "react";
import { ChatSidebar } from "@/components/chat-sidebar";
import { SidebarToggle } from "@/components/chat-sidebar";
import {
  ChatMessages,
  TypingIndicator,
  Message,
} from "@/components/chat-messages";
import { ChatInput } from "@/components/chat-input";
import { ChatHeader } from "@/components/chat-header";

const WELCOME_MESSAGE = `¡Hola! Soy tu guía experto en fútbol y música. ¿Sobre qué tema te gustaría aprender hoy?`;

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  timestamp: string;
}

export default function ChatbotPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Cargar historial
  useEffect(() => {
    const saved = localStorage.getItem("futbol_musica_sessions");
    if (saved) {
      const parsed = JSON.parse(saved);
      setConversations(parsed);
      if (parsed.length > 0) setActiveChatId(parsed[0].id);
    } else {
      createNewChat();
    }
  }, []);

  // Guardar historial
  useEffect(() => {
    if (conversations.length > 0) {
      localStorage.setItem("futbol_musica_sessions", JSON.stringify(conversations));
    }
  }, [conversations]);

  // Scroll automático
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversations, activeChatId, isTyping]);

  const createNewChat = () => {
    const newId = `chat-${Date.now()}`;
    const newChat: Conversation = {
      id: newId,
      title: "Nueva conversación",
      messages: [
        {
          id: "welcome",
          content: WELCOME_MESSAGE,
          sender: "bot",
          timestamp: new Date().toISOString(),
        },
      ],
      timestamp: new Date().toISOString(),
    };
    setConversations([newChat, ...conversations]);
    setActiveChatId(newId);
  };

  const deleteConversation = (id: string) => {
    const updated = conversations.filter((c) => c.id !== id);
    setConversations(updated);
    if (activeChatId === id) {
      setActiveChatId(updated.length > 0 ? updated[0].id : null);
    }
    if (updated.length === 0) localStorage.removeItem("futbol_musica_sessions");
  };

  const handleSendMessage = async (content: string) => {
    if (!activeChatId) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      content,
      sender: "user",
      timestamp: new Date().toISOString(),
    };

    setConversations((prev) =>
      prev.map((chat) => {
        if (chat.id === activeChatId) {
          return {
            ...chat,
            messages: [...chat.messages, userMsg],
            title:
              chat.messages.length <= 1
                ? content.substring(0, 25) + "..."
                : chat.title,
          };
        }
        return chat;
      }),
    );

    setIsTyping(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:10000/chat",
        {
          method: "POST",
          mode: "cors",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ message: content }),
        },
      );

      if (!response.ok) throw new Error("Error en el servidor");

      const data = await response.json();
      const botMsg: Message = {
        id: `b-${Date.now()}`,
        content: data.response,
        sender: "bot",
        timestamp: new Date().toISOString(),
      };

      setConversations((prev) =>
        prev.map((chat) =>
          chat.id === activeChatId
            ? { ...chat, messages: [...chat.messages, botMsg] }
            : chat,
        ),
      );
    } catch (error) {
      console.error("Error:", error);
      const errorMsg: Message = {
        id: `err-${Date.now()}`,
        content:
          "No pude conectar con el asistente. Por favor, verifica tu conexión o dale a 'Permitir' si el navegador te lo pide.",
        sender: "bot",
        timestamp: new Date().toISOString(),
      };
      setConversations((prev) =>
        prev.map((chat) =>
          chat.id === activeChatId
            ? { ...chat, messages: [...chat.messages, errorMsg] }
            : chat,
        ),
      );
    } finally {
      setIsTyping(false);
    }
  };

  const activeChat = conversations.find((c) => c.id === activeChatId);

  return (
    <main className="h-dvh flex bg-gradient-to-br from-green-900 to-blue-900 overflow-hidden relative">
      {/* Fondo decorativo con círculos simples */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl" />
      </div>
      
      <ChatSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        conversations={conversations}
        activeId={activeChatId}
        onSelect={setActiveChatId}
        onDelete={deleteConversation}
        onNewChat={createNewChat}
      />

      <SidebarToggle onClick={() => setSidebarOpen(true)} />

      <div className="flex-1 flex flex-col min-w-0">
        <ChatHeader selectedTopic="football_music" />

        <div className="flex-1 overflow-hidden flex flex-col bg-gradient-to-b from-green-950/30 to-blue-950/30 backdrop-blur-sm">
          <ChatMessages messages={activeChat?.messages || []} />
          {isTyping && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        <ChatInput onSendMessage={handleSendMessage} disabled={isTyping} />
      </div>
    </main>
  );
}