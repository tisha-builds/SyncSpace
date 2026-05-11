/**
 * backend/server.js — Node + Express + Socket.IO real-time backend.
 *
 * Run:
 *   npm install express socket.io cors uuid
 *   node backend/server.js
 */
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: 'http://localhost:5173', methods: ['GET', 'POST'] },
});

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// ─── In-memory state (replace with DB in production) ─────────────────────────
const channels = {
  ch1: { id: 'ch1', name: 'general',     messages: [], members: new Set() },
  ch2: { id: 'ch2', name: 'design',      messages: [], members: new Set() },
  ch3: { id: 'ch3', name: 'engineering', messages: [], members: new Set() },
};
const presence = {}; // userId -> { status, socketId }

// ─── REST API ─────────────────────────────────────────────────────────────────
app.get('/api/channels', (_req, res) => {
  res.json(Object.values(channels).map(({ members, ...ch }) => ({
    ...ch,
    memberCount: members.size,
  })));
});

app.get('/api/channels/:id/messages', (req, res) => {
  const ch = channels[req.params.id];
  if (!ch) return res.status(404).json({ error: 'Channel not found' });
  res.json(ch.messages.slice(-50)); // last 50 messages
});

app.get('/api/presence', (_req, res) => {
  res.json(presence);
});

// ─── WebSocket ────────────────────────────────────────────────────────────────
io.on('connection', (socket) => {
  const userId = socket.handshake.query.userId ?? `anon_${socket.id}`;
  console.log(`✅ User connected: ${userId} (${socket.id})`);

  // Mark online
  presence[userId] = { status: 'online', socketId: socket.id };
  io.emit('presence:update', { userId, status: 'online' });

  // Join a channel room
  socket.on('channel:join', (channelId) => {
    socket.join(channelId);
    if (channels[channelId]) {
      channels[channelId].members.add(userId);
      socket.to(channelId).emit('channel:user_joined', { userId, channelId });
    }
  });

  // Leave a channel room
  socket.on('channel:leave', (channelId) => {
    socket.leave(channelId);
    if (channels[channelId]) channels[channelId].members.delete(userId);
  });

  // New chat message
  socket.on('message:send', ({ channelId, content }) => {
    const ch = channels[channelId];
    if (!ch) return;
    const msg = {
      id: uuidv4(),
      channelId,
      senderId: userId,
      content,
      timestamp: new Date().toISOString(),
    };
    ch.messages.push(msg);
    io.to(channelId).emit('message:new', msg);
  });

  // Typing indicator
  socket.on('typing:start', ({ channelId }) => {
    socket.to(channelId).emit('typing:update', { userId, channelId, typing: true });
  });
  socket.on('typing:stop', ({ channelId }) => {
    socket.to(channelId).emit('typing:update', { userId, channelId, typing: false });
  });

  // Reaction
  socket.on('message:react', ({ channelId, messageId, emoji }) => {
    io.to(channelId).emit('message:reaction', { messageId, emoji, userId });
  });

  // Disconnect
  socket.on('disconnect', () => {
    presence[userId] = { status: 'offline', socketId: null };
    io.emit('presence:update', { userId, status: 'offline' });
    console.log(`❌ User disconnected: ${userId}`);
  });
});

const PORT = process.env.PORT ?? 4000;
server.listen(PORT, () => console.log(`🚀 SyncSpace server running at http://localhost:${PORT}`));
