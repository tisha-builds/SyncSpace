import type { User, Channel, Message, Document, Team, Notification } from '../types';

export const currentUser: User = {
  id: 'u0',
  name: 'You',
  email: 'you@syncspace.app',
  avatar: 'YO',
  avatarColor: '#5060ee',
  role: 'admin',
  presence: 'online',
  joinedAt: '2024-01-01',
};

export const mockUsers: User[] = [
  currentUser,
  { id: 'u1', name: 'Priya Mehta',   email: 'priya@co.com',  avatar: 'PM', avatarColor: '#4ecdc4', role: 'owner',  presence: 'online',  joinedAt: '2024-01-01' },
  { id: 'u2', name: 'Alex Rivera',   email: 'alex@co.com',   avatar: 'AR', avatarColor: '#ff6b8a', role: 'member', presence: 'online',  joinedAt: '2024-01-10' },
  { id: 'u3', name: 'Sam Chen',      email: 'sam@co.com',    avatar: 'SC', avatarColor: '#ffb347', role: 'member', presence: 'away',    joinedAt: '2024-02-01' },
  { id: 'u4', name: 'Jordan Lee',    email: 'jordan@co.com', avatar: 'JL', avatarColor: '#9aaaff', role: 'member', presence: 'offline', joinedAt: '2024-02-15' },
  { id: 'u5', name: 'Fatima Noor',   email: 'fatima@co.com', avatar: 'FN', avatarColor: '#4ecdc4', role: 'guest',  presence: 'online',  joinedAt: '2024-03-01' },
  { id: 'u6', name: 'Marcus Webb',   email: 'marcus@co.com', avatar: 'MW', avatarColor: '#5060ee', role: 'member', presence: 'offline', joinedAt: '2024-03-10' },
];

export const mockTeam: Team = {
  id: 'team1',
  name: 'Acme Design Co.',
  avatar: 'AC',
  plan: 'pro',
};

const now = new Date();
const t = (minAgo: number) => new Date(now.getTime() - minAgo * 60000).toISOString();

export const mockChannels: Channel[] = [
  { id: 'ch1', name: 'general',      type: 'text',         unread: 3,  pinned: true,  memberIds: ['u0','u1','u2','u3','u4','u5','u6'], createdAt: t(10000), description: 'Team-wide announcements and conversations' },
  { id: 'ch2', name: 'design',       type: 'text',         unread: 0,  pinned: false, memberIds: ['u0','u1','u2','u5'],              createdAt: t(5000),  description: 'Design discussions, files and feedback' },
  { id: 'ch3', name: 'engineering',  type: 'text',         unread: 7,  pinned: false, memberIds: ['u0','u3','u4','u6'],              createdAt: t(5000),  description: 'Code reviews, deploys, tech discussions' },
  { id: 'ch4', name: 'announcements',type: 'announcement', unread: 1,  pinned: true,  memberIds: ['u0','u1','u2','u3','u4','u5','u6'], createdAt: t(8000),  description: 'Official team announcements' },
  { id: 'ch5', name: 'random',       type: 'text',         unread: 0,  pinned: false, memberIds: ['u0','u1','u2','u3'],              createdAt: t(3000),  description: 'Watercooler chat' },
];

export const mockMessages: Record<string, Message[]> = {
  ch1: [
    { id: 'm1',  channelId: 'ch1', senderId: 'u1', content: "Morning everyone! 👋 Ready for the sprint review today?", timestamp: t(62) },
    { id: 'm2',  channelId: 'ch1', senderId: 'u2', content: "Absolutely! I finished the new onboarding flow mockups last night. Will share in the design channel.", timestamp: t(58) },
    { id: 'm3',  channelId: 'ch1', senderId: 'u3', content: "Nice one Alex! I'll make sure the backend endpoints are ready before 3pm.", timestamp: t(55) },
    { id: 'm4',  channelId: 'ch1', senderId: 'u0', content: "Great. Also a reminder — team retrospective is at 4:30pm. Please fill out the async form before then.", timestamp: t(50), reactions: [{ emoji: '👍', userIds: ['u1','u2','u3'] }, { emoji: '✅', userIds: ['u1'] }] },
    { id: 'm5',  channelId: 'ch1', senderId: 'u4', content: "Will do! Any blocker I should know about before the retro?", timestamp: t(40) },
    { id: 'm6',  channelId: 'ch1', senderId: 'u1', content: "Just the payment integration — still waiting on API keys from the client. Jordan, can you follow up?", timestamp: t(35) },
    { id: 'm7',  channelId: 'ch1', senderId: 'u4', content: "On it. Should have an update by noon.", timestamp: t(30) },
    { id: 'm8',  channelId: 'ch1', senderId: 'u2', content: "Here are the mockups I mentioned:", timestamp: t(20), attachments: [{ name: 'onboarding-v3.fig', type: 'file', url: '#', size: '4.2 MB' }] },
    { id: 'm9',  channelId: 'ch1', senderId: 'u5', content: "These look amazing Alex! Love the progress indicator on step 2.", timestamp: t(15), reactions: [{ emoji: '🔥', userIds: ['u1','u0'] }] },
    { id: 'm10', channelId: 'ch1', senderId: 'u3', content: "Agreed. Let's ship this week 🚀", timestamp: t(5) },
  ],
  ch2: [
    { id: 'd1', channelId: 'ch2', senderId: 'u2', content: "Sharing the updated brand tokens doc. Colors, spacing, and type scale are all updated.", timestamp: t(120) },
    { id: 'd2', channelId: 'ch2', senderId: 'u1', content: "Perfect timing! I was about to ask. The new teal accent looks great.", timestamp: t(110) },
    { id: 'd3', channelId: 'ch2', senderId: 'u5', content: "Can we discuss the mobile nav pattern? I have some accessibility concerns with the current hamburger approach.", timestamp: t(90) },
    { id: 'd4', channelId: 'ch2', senderId: 'u2', content: "Good point Fatima. Let me schedule a quick 20 min call this afternoon.", timestamp: t(80) },
  ],
  ch3: [
    { id: 'e1', channelId: 'ch3', senderId: 'u3', content: "Just pushed the WebSocket refactor. PRs are ready for review — sam/ws-refactor on GitHub.", timestamp: t(200) },
    { id: 'e2', channelId: 'ch3', senderId: 'u6', content: "On it. Looks clean from a quick scan. Will give it a proper review before EOD.", timestamp: t(150) },
    { id: 'e3', channelId: 'ch3', senderId: 'u4', content: "Deploy to staging went smooth. Tests passing ✅", timestamp: t(60) },
    { id: 'e4', channelId: 'ch3', senderId: 'u3', content: "Awesome. Prod deploy queued for tomorrow morning after stand-up.", timestamp: t(20) },
  ],
  ch4: [
    { id: 'a1', channelId: 'ch4', senderId: 'u1', content: "🎉 We just hit **500 beta users**! Huge milestone for the team. Thank you all for the incredible work this quarter.", timestamp: t(1440) },
    { id: 'a2', channelId: 'ch4', senderId: 'u1', content: "Reminder: New work-from-home policy takes effect on Monday. Please review the updated handbook.", timestamp: t(720) },
  ],
  ch5: [
    { id: 'r1', channelId: 'ch5', senderId: 'u2', content: "Anyone seen that new AI video editor that dropped yesterday? Wild stuff.", timestamp: t(300) },
    { id: 'r2', channelId: 'ch5', senderId: 'u3', content: "Yes! The voice cloning feature is insane. Also slightly terrifying lol", timestamp: t(280) },
    { id: 'r3', channelId: 'ch5', senderId: 'u1', content: "Ok but what's everyone's lunch order? I'm doing a run to that Thai place 🍜", timestamp: t(60) },
  ],
};

export const mockDocuments: Document[] = [
  { id: 'doc1', title: 'Q3 Product Roadmap',       content: '# Q3 Product Roadmap\n\nThis document outlines our priorities for Q3...',        status: 'published', authorId: 'u1', collaboratorIds: ['u0','u2','u3'],    updatedAt: t(30),   createdAt: t(10080), wordCount: 1240 },
  { id: 'doc2', title: 'Brand Guidelines v2',      content: '# Brand Guidelines\n\n## Colors\n\nOur primary palette...',                        status: 'published', authorId: 'u2', collaboratorIds: ['u1','u5'],         updatedAt: t(120),  createdAt: t(20160), wordCount: 840 },
  { id: 'doc3', title: 'Engineering Runbook',      content: '# Engineering Runbook\n\n## Deployment Process\n\n...',                           status: 'published', authorId: 'u3', collaboratorIds: ['u4','u6'],         updatedAt: t(360),  createdAt: t(30000), wordCount: 2100 },
  { id: 'doc4', title: 'Onboarding Flow — Draft',  content: '# Onboarding Flow\n\nDraft for the new user onboarding experience...',           status: 'draft',     authorId: 'u2', collaboratorIds: ['u0','u5'],         updatedAt: t(60),   createdAt: t(1440),  wordCount: 320 },
  { id: 'doc5', title: 'Sprint Retrospective #8',  content: '# Sprint Retro #8\n\n## What went well\n\n- Shipped onboarding v2...',            status: 'draft',     authorId: 'u0', collaboratorIds: ['u1','u2','u3'],    updatedAt: t(10),   createdAt: t(120),   wordCount: 180 },
  { id: 'doc6', title: 'API Documentation v1',     content: '# API Docs\n\n## Authentication\n\n...',                                          status: 'archived',  authorId: 'u6', collaboratorIds: ['u3'],              updatedAt: t(2880), createdAt: t(40000), wordCount: 3400 },
];

export const mockNotifications: Notification[] = [
  { id: 'n1', type: 'mention', message: 'Priya mentioned you in #general',       timestamp: t(5),    read: false, channelId: 'ch1' },
  { id: 'n2', type: 'reply',   message: 'Alex replied to your message',           timestamp: t(15),   read: false, channelId: 'ch1' },
  { id: 'n3', type: 'doc',     message: 'Sam edited "Engineering Runbook"',       timestamp: t(60),   read: false },
  { id: 'n4', type: 'invite',  message: 'Fatima joined the workspace',            timestamp: t(120),  read: true },
  { id: 'n5', type: 'mention', message: 'Jordan mentioned you in #engineering',  timestamp: t(200),  read: true, channelId: 'ch3' },
];
