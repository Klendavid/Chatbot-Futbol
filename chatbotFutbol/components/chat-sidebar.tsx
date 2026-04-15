"use client";

import { Trash2, Plus, MessageSquare, Menu, Trophy, Music2 } from "lucide-react";
import { Conversation } from "@/app/page";

interface ChatSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onNewChat: () => void;
}

// ESTO SOLUCIONA EL ERROR DE IMPORTACIÓN EN PAGE.TSX
export function SidebarToggle({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="fixed top-4 left-4 z-40 lg:hidden p-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg shadow-md hover:opacity-90 transition-all"
    >
      <Menu size={20} />
    </button>
  );
}

export function ChatSidebar({
  isOpen,
  onClose,
  conversations,
  activeId,
  onSelect,
  onDelete,
  onNewChat,
}: ChatSidebarProps) {
  return (
    <>
      {/* Overlay para móviles */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 w-72 bg-gradient-to-b from-green-900/90 to-blue-900/90 backdrop-blur-xl border-r border-green-500/30 z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full p-4">
          {/* Botón Nuevo Chat */}
          <button
            onClick={() => {
              onNewChat();
              if (window.innerWidth < 1024) onClose();
            }}
            className="flex items-center gap-2 w-full p-3 mb-6 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl hover:opacity-90 transition-all shadow-lg font-medium"
          >
            <Plus size={20} />
            Nueva conversación ⚽🎵
          </button>

          <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
            <p className="text-xs font-semibold text-green-300 uppercase tracking-wider mb-3 px-2 flex items-center gap-2">
              <Trophy size={14} />
              <Music2 size={14} />
              Historial de conversaciones
            </p>

            {conversations.length === 0 ? (
              <p className="text-sm text-green-200/70 px-2 italic">
                No hay conversaciones recientes
              </p>
            ) : (
              conversations.map((chat) => (
                <div
                  key={chat.id}
                  className={`group flex items-center justify-between gap-2 p-3 rounded-xl cursor-pointer transition-all ${
                    activeId === chat.id
                      ? "bg-green-500/20 border border-green-500/50 shadow-sm"
                      : "hover:bg-green-500/10 text-green-100 hover:text-white"
                  }`}
                  onClick={() => {
                    onSelect(chat.id);
                    if (window.innerWidth < 1024) onClose();
                  }}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    {/* Icono dinámico según el tema - SIN PASTEL */}
                    {activeId === chat.id ? (
                      <Trophy size={18} className="shrink-0 text-yellow-500" />
                    ) : (
                      <Music2 size={18} className="shrink-0 text-green-300" />
                    )}
                    <span className="text-sm truncate font-medium">
                      {chat.title}
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(chat.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/20 hover:text-red-400 rounded-md transition-all"
                    title="Eliminar conversación"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer del Sidebar - Botón eliminado */}
          <div className="mt-auto pt-4 border-t border-green-500/30">
            <div className="flex items-center gap-3 px-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-600 to-blue-600 flex items-center justify-center text-white font-bold text-xs">
                ⚽
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-white">Klenyerber Bustamante</span>
                <span className="text-[10px] text-green-300 flex items-center gap-1">
                  <span>🎵 Fanático del fútbol</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}