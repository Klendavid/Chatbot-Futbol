"use client"

import { MoreVertical, Music2, Trophy, Mic, Volume2, Sparkles } from "lucide-react"

interface ChatHeaderProps {
  selectedTopic: string
}

const topicInfo: Record<string, { name: string; icon: JSX.Element; gradient: string; badge: string }> = {
  football: { 
    name: "Fútbol", 
    icon: <Trophy className="w-5 h-5 md:w-6 md:h-6" />, 
    gradient: "from-green-600 to-emerald-600",
    badge: "⚽ Partido en vivo"
  },
  music: { 
    name: "Música", 
    icon: <Music2 className="w-5 h-5 md:w-6 md:h-6" />, 
    gradient: "from-purple-600 to-pink-600",
    badge: "🎵 En ritmo"
  },
  football_music: { 
    name: "Fútbol & Música", 
    icon: <div className="flex gap-1"><Trophy className="w-5 h-5 md:w-6 md:h-6" /><Music2 className="w-5 h-5 md:w-6 md:h-6" /></div>, 
    gradient: "from-green-600 via-blue-600 to-purple-600",
    badge: "⚽🎵 Fusión perfecta"
  },
  world: { 
    name: "General", 
    icon: <Sparkles className="w-5 h-5 md:w-6 md:h-6" />, 
    gradient: "from-blue-600 to-cyan-600",
    badge: "🌍 Explorando"
  },
}

export function ChatHeader({ selectedTopic }: ChatHeaderProps) {
  const info = topicInfo[selectedTopic] || topicInfo.world

  return (
    <header className="relative px-4 md:px-6 py-4 border-b border-white/10 bg-gradient-to-r from-gray-900/95 to-gray-800/95 backdrop-blur-xl shadow-xl overflow-hidden">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-r from-green-500 to-purple-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-r from-blue-500 to-pink-500 rounded-full blur-3xl" />
      </div>

      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3 ml-14 lg:ml-0">
          {/* Icono animado con gradiente */}
          <div className={`relative w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r ${info.gradient} flex items-center justify-center shadow-lg group`}>
            <div className="absolute inset-0 rounded-full bg-white/20 animate-pulse group-hover:animate-none" />
            <div className="text-white relative z-10">
              {info.icon}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-white text-base md:text-lg tracking-tight">
                {info.name}
              </h2>
              <div className="hidden md:flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 backdrop-blur-sm">
                <Mic size={12} className="text-green-400" />
                <Volume2 size={12} className="text-purple-400" />
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-xs text-green-300 font-medium">En vivo</span>
              </div>
              <span className="text-xs text-gray-400">•</span>
              <span className="text-xs text-gray-300 flex items-center gap-1">
                <span className="hidden sm:inline">{info.badge}</span>
                <span className="sm:hidden">Activo</span>
              </span>
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex items-center gap-1">
          <button 
            className="p-2 rounded-full hover:bg-white/10 transition-all duration-300 group"
            aria-label="Reproducir música"
          >
            <Music2 className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors" />
          </button>
          <button 
            className="p-2 rounded-full hover:bg-white/10 transition-all duration-300"
            aria-label="Más opciones"
          >
            <MoreVertical className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
          </button>
        </div>
      </div>

      {/* Barra decorativa inferior */}
      <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${info.gradient} transition-all duration-300`} style={{ width: '30%' }} />
    </header>
  )
}