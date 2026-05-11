import { useState } from 'react';
import { Paperclip, SmilePlus } from 'lucide-react';
import type { Message } from '../../types';
import { Avatar } from '../../components/ui/Avatar';
import { mockUsers } from '../../services/mockData';
import { formatMessageTime } from '../../utils/format';
import { useAppStore } from '../../store/useAppStore';

const QUICK_REACTIONS = ['👍', '🔥', '✅', '❤️', '😂', '🚀'];

interface MessageItemProps {
  message: Message;
  compact?: boolean; // same sender consecutive
}

export function MessageItem({ message, compact }: MessageItemProps) {
  const [showReactions, setShowReactions] = useState(false);
  const { addReaction } = useAppStore();
  const sender = mockUsers.find((u) => u.id === message.senderId);

  return (
    <div
      className="group flex gap-3 px-4 py-1 hover:bg-cloud-50/60 rounded-xl transition-colors relative"
      onMouseEnter={() => setShowReactions(true)}
      onMouseLeave={() => setShowReactions(false)}
    >
      {/* Avatar or spacer */}
      {compact ? (
        <div className="w-8 flex-shrink-0" />
      ) : (
        <Avatar user={sender} size="sm" showPresence className="mt-0.5" />
      )}

      <div className="flex-1 min-w-0">
        {/* Header */}
        {!compact && (
          <div className="flex items-baseline gap-2 mb-0.5">
            <span className="text-sm font-semibold text-cloud-800">{sender?.name ?? 'Unknown'}</span>
            <span className="text-[11px] text-cloud-400">{formatMessageTime(message.timestamp)}</span>
            {message.edited && <span className="text-[10px] text-cloud-400 italic">(edited)</span>}
          </div>
        )}

        {/* Content */}
        <p className="text-sm text-cloud-700 leading-relaxed break-words">
          {message.content}
        </p>

        {/* Attachments */}
        {message.attachments?.map((att) => (
          <div key={att.name} className="mt-2 inline-flex items-center gap-2 bg-cloud-100 border border-cloud-200 rounded-xl px-3 py-2 text-xs text-cloud-600 hover:bg-cloud-50 cursor-pointer transition-colors max-w-xs">
            <Paperclip size={12} className="flex-shrink-0 text-iris-500" />
            <span className="truncate font-medium">{att.name}</span>
            {att.size && <span className="text-cloud-400 flex-shrink-0">{att.size}</span>}
          </div>
        ))}

        {/* Reactions */}
        {message.reactions && message.reactions.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {message.reactions.filter((r) => r.userIds.length > 0).map((r) => (
              <button
                key={r.emoji}
                onClick={() => addReaction(message.channelId, message.id, r.emoji)}
                className={`flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs transition-colors ${
                  r.userIds.includes('u0')
                    ? 'bg-iris-50 border-iris-200 text-iris-600'
                    : 'bg-cloud-50 border-cloud-200 text-cloud-600 hover:bg-cloud-100'
                }`}
              >
                <span>{r.emoji}</span>
                <span className="font-medium">{r.userIds.length}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Floating reaction picker */}
      {showReactions && (
        <div className="absolute right-4 top-0 -translate-y-full bg-white border border-cloud-200 rounded-xl shadow-medium px-2 py-1.5 flex items-center gap-1 z-10">
          {QUICK_REACTIONS.map((emoji) => (
            <button
              key={emoji}
              onClick={() => addReaction(message.channelId, message.id, emoji)}
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-cloud-100 text-base transition-colors"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
