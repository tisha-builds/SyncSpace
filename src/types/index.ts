export type Role = 'owner' | 'admin' | 'member' | 'guest';
export type PresenceStatus = 'online' | 'away' | 'offline';
export type ChannelType = 'text' | 'announcement';
export type DocStatus = 'draft' | 'published' | 'archived';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;       // initials or url
  avatarColor: string;
  role: Role;
  presence: PresenceStatus;
  joinedAt: string;
}

export interface Channel {
  id: string;
  name: string;
  description?: string;
  type: ChannelType;
  unread: number;
  pinned?: boolean;
  memberIds: string[];
  createdAt: string;
}

export interface Message {
  id: string;
  channelId: string;
  senderId: string;
  content: string;
  timestamp: string;
  edited?: boolean;
  reactions?: Reaction[];
  attachments?: Attachment[];
}

export interface Reaction {
  emoji: string;
  userIds: string[];
}

export interface Attachment {
  name: string;
  type: 'image' | 'file';
  url: string;
  size?: string;
}

export interface Document {
  id: string;
  title: string;
  content: string;
  status: DocStatus;
  authorId: string;
  collaboratorIds: string[];
  updatedAt: string;
  createdAt: string;
  wordCount?: number;
}

export interface Team {
  id: string;
  name: string;
  avatar: string;
  plan: 'free' | 'pro' | 'enterprise';
}

export interface Notification {
  id: string;
  type: 'mention' | 'reply' | 'invite' | 'doc';
  message: string;
  timestamp: string;
  read: boolean;
  channelId?: string;
}
