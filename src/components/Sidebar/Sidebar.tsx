import { useState } from 'react';
import {
  Hash, Megaphone, Plus, ChevronDown, ChevronRight,
  MessageSquare, FileText, Users, Settings,
  Bell, Search, Sparkles,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { mockTeam, mockUsers } from '../../services/mockData';
import { Avatar } from '../ui/Avatar';
import type { Channel } from '../../types';

const navItems = [
  { id: 'chat',      label: 'Channels',  icon: MessageSquare },
  { id: 'documents', label: 'Docs',      icon: FileText },
  { id: 'members',   label: 'Members',   icon: Users },
  { id: 'settings',  label: 'Settings',  icon: Settings },
] as const;

function ChannelItem({ ch, active, onClick }: { ch: Channel; active: boolean; onClick: () => void }) {
  const Icon = ch.type === 'announcement' ? Megaphone : Hash;
  return (
    <button
      onClick={onClick}
      className={`sidebar-item w-full text-left group ${active ? 'active' : ''}`}
    >
      <Icon size={14} className="flex-shrink-0" />
      <span className="flex-1 truncate">{ch.name}</span>
      {ch.unread > 0 && (
        <span className="ml-auto flex-shrink-0 min-w-[18px] h-[18px] bg-iris-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center px-1">
          {ch.unread > 9 ? '9+' : ch.unread}
        </span>
      )}
    </button>
  );
}

export function Sidebar() {
  const { activeChannelId, activeView, setActiveChannel, setActiveView, notifications } = useAppStore();
  const [channelsOpen, setChannelsOpen] = useState(true);
  const [dmOpen, setDmOpen] = useState(true);
  const channels = useAppStore((s) => s.channels);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const dmUsers = mockUsers.filter((u) => u.id !== 'u0').slice(0, 4);

  return (
    <aside className="w-60 flex-shrink-0 bg-cloud-900 flex flex-col h-screen overflow-hidden">
      {/* Team header */}
      <div className="px-4 py-4 border-b border-cloud-700/50">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-iris-500 flex items-center justify-center flex-shrink-0">
            <Sparkles size={14} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-display font-semibold text-white truncate">{mockTeam.name}</div>
            <div className="text-[10px] text-cloud-400 capitalize">{mockTeam.plan} plan</div>
          </div>
          <button className="p-1 rounded-lg hover:bg-cloud-700 text-cloud-400 hover:text-white transition-colors relative">
            <Bell size={14} />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-iris-400 rounded-full" />
            )}
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="px-3 py-3">
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-xl bg-cloud-800 text-cloud-400 text-xs hover:bg-cloud-700 hover:text-cloud-200 transition-colors">
          <Search size={12} />
          <span>Search…</span>
          <span className="ml-auto text-[10px] bg-cloud-700 px-1.5 py-0.5 rounded font-mono">⌘K</span>
        </button>
      </div>

      {/* Nav */}
      <nav className="px-3 py-1 space-y-0.5">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`sidebar-item w-full ${activeView === item.id ? 'active' : 'text-cloud-400 hover:text-cloud-200 hover:bg-cloud-800'}`}
          >
            <item.icon size={15} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="px-3 my-2 border-t border-cloud-700/40" />

      {/* Channels section */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-3 space-y-4 pb-4">
        <div>
          <button
            onClick={() => setChannelsOpen(!channelsOpen)}
            className="flex items-center gap-1 w-full text-[11px] font-semibold uppercase tracking-wider text-cloud-500 hover:text-cloud-300 transition-colors mb-1 px-1"
          >
            {channelsOpen ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
            Channels
            <button
              onClick={(e) => e.stopPropagation()}
              className="ml-auto p-0.5 rounded hover:bg-cloud-700 text-cloud-600 hover:text-cloud-300 transition-colors"
            >
              <Plus size={11} />
            </button>
          </button>

          {channelsOpen && (
            <div className="space-y-0.5">
              {channels.map((ch) => (
                <ChannelItem
                  key={ch.id}
                  ch={ch}
                  active={activeChannelId === ch.id && activeView === 'chat'}
                  onClick={() => setActiveChannel(ch.id)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Direct Messages */}
        <div>
          <button
            onClick={() => setDmOpen(!dmOpen)}
            className="flex items-center gap-1 w-full text-[11px] font-semibold uppercase tracking-wider text-cloud-500 hover:text-cloud-300 transition-colors mb-1 px-1"
          >
            {dmOpen ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
            Direct Messages
            <button
              onClick={(e) => e.stopPropagation()}
              className="ml-auto p-0.5 rounded hover:bg-cloud-700 text-cloud-600 hover:text-cloud-300 transition-colors"
            >
              <Plus size={11} />
            </button>
          </button>

          {dmOpen && (
            <div className="space-y-0.5">
              {dmUsers.map((u) => (
                <button key={u.id} className="sidebar-item w-full text-cloud-400 hover:text-cloud-200 hover:bg-cloud-800">
                  <Avatar user={u} size="xs" showPresence />
                  <span className="truncate text-xs">{u.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Current user footer */}
      <div className="px-3 py-3 border-t border-cloud-700/40">
        <div className="flex items-center gap-2.5">
          <Avatar user={mockUsers[0]} size="sm" showPresence />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold text-white truncate">You</div>
            <div className="text-[10px] text-cloud-400">Active</div>
          </div>
          <button className="p-1 rounded-lg hover:bg-cloud-700 text-cloud-500 hover:text-cloud-300 transition-colors">
            <Settings size={13} />
          </button>
        </div>
      </div>
    </aside>
  );
}
