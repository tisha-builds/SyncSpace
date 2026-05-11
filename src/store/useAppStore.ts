import { create } from 'zustand';
import type { Channel, Message, Document, Notification } from '../types';
import {
  mockChannels, mockMessages, mockDocuments,
  mockNotifications, mockUsers, currentUser,
} from '../services/mockData';

interface AppState {
  // Navigation
  activeChannelId: string;
  activeView: 'chat' | 'documents' | 'members' | 'settings';
  sidebarCollapsed: boolean;

  // Data
  channels: Channel[];
  messages: Record<string, Message[]>;
  documents: Document[];
  notifications: Notification[];
  isTyping: Record<string, string[]>; // channelId -> typing userIds

  // Chat actions
  setActiveChannel: (id: string) => void;
  setActiveView: (view: AppState['activeView']) => void;
  sendMessage: (channelId: string, content: string) => void;
  addReaction: (channelId: string, messageId: string, emoji: string) => void;
  markChannelRead: (channelId: string) => void;
  toggleSidebar: () => void;

  // Document actions
  createDocument: (title: string) => Document;
  updateDocument: (id: string, updates: Partial<Document>) => void;

  // Notification actions
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Simulated typing
  simulateTyping: (channelId: string) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  activeChannelId: 'ch1',
  activeView: 'chat',
  sidebarCollapsed: false,
  channels: mockChannels,
  messages: mockMessages,
  documents: mockDocuments,
  notifications: mockNotifications,
  isTyping: {},

  setActiveChannel: (id) => {
    set({ activeChannelId: id, activeView: 'chat' });
    get().markChannelRead(id);
  },

  setActiveView: (view) => set({ activeView: view }),

  sendMessage: (channelId, content) => {
    if (!content.trim()) return;
    const msg: Message = {
      id: `msg_${Date.now()}`,
      channelId,
      senderId: currentUser.id,
      content: content.trim(),
      timestamp: new Date().toISOString(),
    };
    set((state) => ({
      messages: {
        ...state.messages,
        [channelId]: [...(state.messages[channelId] ?? []), msg],
      },
    }));
  },

  addReaction: (channelId, messageId, emoji) => {
    set((state) => {
      const msgs = state.messages[channelId] ?? [];
      return {
        messages: {
          ...state.messages,
          [channelId]: msgs.map((m) => {
            if (m.id !== messageId) return m;
            const existing = m.reactions ?? [];
            const idx = existing.findIndex((r) => r.emoji === emoji);
            if (idx === -1) {
              return { ...m, reactions: [...existing, { emoji, userIds: [currentUser.id] }] };
            }
            const r = existing[idx];
            const already = r.userIds.includes(currentUser.id);
            const updated = already
              ? { ...r, userIds: r.userIds.filter((u) => u !== currentUser.id) }
              : { ...r, userIds: [...r.userIds, currentUser.id] };
            return { ...m, reactions: existing.map((x, i) => (i === idx ? updated : x)) };
          }),
        },
      };
    });
  },

  markChannelRead: (channelId) => {
    set((state) => ({
      channels: state.channels.map((c) =>
        c.id === channelId ? { ...c, unread: 0 } : c
      ),
    }));
  },

  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

  createDocument: (title) => {
    const doc: Document = {
      id: `doc_${Date.now()}`,
      title,
      content: `# ${title}\n\nStart writing here…`,
      status: 'draft',
      authorId: currentUser.id,
      collaboratorIds: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      wordCount: 0,
    };
    set((s) => ({ documents: [doc, ...s.documents] }));
    return doc;
  },

  updateDocument: (id, updates) => {
    set((s) => ({
      documents: s.documents.map((d) =>
        d.id === id ? { ...d, ...updates, updatedAt: new Date().toISOString() } : d
      ),
    }));
  },

  markNotificationRead: (id) => {
    set((s) => ({
      notifications: s.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  },

  markAllNotificationsRead: () => {
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    }));
  },

  simulateTyping: (channelId) => {
    const typers = mockUsers.filter((u) => u.id !== 'u0').slice(0, 1);
    set((s) => ({
      isTyping: { ...s.isTyping, [channelId]: typers.map((u) => u.id) },
    }));
    setTimeout(() => {
      set((s) => {
        const updated = { ...s.isTyping };
        delete updated[channelId];
        return { isTyping: updated };
      });
    }, 2500);
  },
}));
