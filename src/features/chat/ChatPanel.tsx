import { useState, useRef, useEffect } from 'react';
import { Hash, Megaphone, Info, Search, Pin, Send, Paperclip, Smile, Users } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { mockUsers } from '../../services/mockData';
import { Avatar } from '../../components/ui/Avatar';
import { MessageItem } from './MessageItem';
import { formatMessageTime } from '../../utils/format';
import { isToday, isYesterday, format } from 'date-fns';

function DateDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 px-4 py-2 my-1">
      <div className="flex-1 h-px bg-cloud-100" />
      <span className="text-[11px] text-cloud-400 font-medium bg-white px-2">{label}</span>
      <div className="flex-1 h-px bg-cloud-100" />
    </div>
  );
}

export function ChatPanel() {
  const { activeChannelId, channels, messages, sendMessage, isTyping, simulateTyping } = useAppStore();
  const [input, setInput] = useState('');
  const [showMembers, setShowMembers] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const channel = channels.find((c) => c.id === activeChannelId);
  const msgs = messages[activeChannelId] ?? [];
  const typingUsers = (isTyping[activeChannelId] ?? []).map((id) => mockUsers.find((u) => u.id === id)).filter(Boolean);
  const channelMembers = mockUsers.filter((u) => channel?.memberIds.includes(u.id));

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs.length, activeChannelId]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(activeChannelId, input);
    setInput('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
    // Simulate another user typing
    if (Math.random() < 0.3) simulateTyping(activeChannelId);
  };

  // Group messages with date headers
  const groupedMessages: Array<{ type: 'date'; label: string } | { type: 'msg'; msg: typeof msgs[0]; compact: boolean }> = [];
  let lastDate = '';
  let lastSender = '';
  for (const msg of msgs) {
    const d = new Date(msg.timestamp);
    const dateKey = isToday(d) ? 'Today' : isYesterday(d) ? 'Yesterday' : format(d, 'MMMM d, yyyy');
    if (dateKey !== lastDate) {
      groupedMessages.push({ type: 'date', label: dateKey });
      lastDate = dateKey;
      lastSender = '';
    }
    const compact = msg.senderId === lastSender;
    groupedMessages.push({ type: 'msg', msg, compact });
    lastSender = msg.senderId;
  }

  const Icon = channel?.type === 'announcement' ? Megaphone : Hash;

  return (
    <div className="flex flex-1 min-w-0 h-screen overflow-hidden">
      {/* Main chat */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="flex items-center gap-3 px-5 py-3.5 border-b border-cloud-100 bg-white flex-shrink-0">
          <Icon size={16} className="text-cloud-400 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-display font-semibold text-cloud-900 text-sm">{channel?.name}</h2>
              {channel?.pinned && <Pin size={11} className="text-iris-400" />}
            </div>
            {channel?.description && (
              <p className="text-xs text-cloud-400 truncate">{channel.description}</p>
            )}
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setShowMembers(!showMembers)}
              className={`btn-ghost py-1.5 ${showMembers ? 'bg-iris-50 text-iris-600' : ''}`}
            >
              <Users size={14} />
              <span className="text-xs">{channelMembers.length}</span>
            </button>
            <button className="btn-ghost py-1.5"><Search size={14} /></button>
            <button className="btn-ghost py-1.5"><Info size={14} /></button>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto scrollbar-thin py-3">
          {/* Channel intro */}
          <div className="px-5 py-6 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-iris-100 flex items-center justify-center mb-3">
              <Icon size={22} className="text-iris-500" />
            </div>
            <h3 className="font-display font-bold text-cloud-900 text-lg mb-1">
              Welcome to #{channel?.name}
            </h3>
            {channel?.description && (
              <p className="text-sm text-cloud-500">{channel.description}</p>
            )}
          </div>

          {groupedMessages.map((item, i) => {
            if (item.type === 'date') return <DateDivider key={`d-${i}`} label={item.label} />;
            return (
              <MessageItem
                key={item.msg.id}
                message={item.msg}
                compact={item.compact}
              />
            );
          })}

          {/* Typing indicator */}
          {typingUsers.length > 0 && (
            <div className="flex items-center gap-2 px-5 py-2">
              <div className="flex -space-x-1">
                {typingUsers.map((u) => u && <Avatar key={u.id} user={u} size="xs" />)}
              </div>
              <div className="flex items-center gap-1 text-xs text-cloud-400">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="ml-1">{typingUsers[0]?.name} is typing…</span>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="px-4 pb-4 pt-2 flex-shrink-0">
          <div className="bg-white border border-cloud-200 rounded-2xl shadow-soft focus-within:border-iris-300 focus-within:shadow-glow-iris transition-all duration-200">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`Message #${channel?.name}…`}
              rows={1}
              className="w-full px-4 pt-3.5 pb-1 bg-transparent text-sm text-cloud-800 placeholder-cloud-400 resize-none focus:outline-none min-h-[44px] max-h-32"
              style={{ height: 'auto' }}
            />
            <div className="flex items-center px-3 pb-2.5 gap-1">
              <button className="p-1.5 rounded-lg hover:bg-cloud-100 text-cloud-400 hover:text-cloud-600 transition-colors">
                <Paperclip size={14} />
              </button>
              <button className="p-1.5 rounded-lg hover:bg-cloud-100 text-cloud-400 hover:text-cloud-600 transition-colors">
                <Smile size={14} />
              </button>
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className={`ml-auto p-1.5 rounded-lg transition-colors ${
                  input.trim()
                    ? 'bg-iris-500 text-white hover:bg-iris-600'
                    : 'bg-cloud-100 text-cloud-300 cursor-not-allowed'
                }`}
              >
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Members sidebar */}
      {showMembers && (
        <div className="w-56 flex-shrink-0 border-l border-cloud-100 bg-white overflow-y-auto scrollbar-thin p-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-cloud-500 mb-3">
            Members — {channelMembers.length}
          </h3>
          <div className="space-y-1">
            {(['online', 'away', 'offline'] as const).map((status) => {
              const group = channelMembers.filter((u) => u.presence === status);
              if (group.length === 0) return null;
              return (
                <div key={status}>
                  <div className="text-[10px] uppercase tracking-wider text-cloud-400 font-semibold mb-1 mt-2 capitalize">
                    {status} — {group.length}
                  </div>
                  {group.map((u) => (
                    <div key={u.id} className="flex items-center gap-2 py-1.5 px-1 rounded-lg hover:bg-cloud-50 transition-colors cursor-pointer">
                      <Avatar user={u} size="sm" showPresence />
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-cloud-700 truncate">{u.name}</div>
                        <div className="text-[10px] text-cloud-400 capitalize">{u.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
