/**
 * src/services/socket.ts
 *
 * Socket.IO client wrapper.
 * In mock mode (VITE_USE_MOCK=true or no VITE_WS_URL), all events are no-ops.
 * Set VITE_WS_URL=http://localhost:4000 to connect to the real backend.
 */
import { io, type Socket } from 'socket.io-client';

const WS_URL = import.meta.env.VITE_WS_URL ?? '';
const USE_MOCK = !WS_URL;

let socket: Socket | null = null;

export function getSocket(userId: string): Socket | null {
  if (USE_MOCK) return null;
  if (!socket) {
    socket = io(WS_URL, { query: { userId }, autoConnect: true });
  }
  return socket;
}

export function disconnectSocket() {
  socket?.disconnect();
  socket = null;
}

// Helper to safely emit events (no-op in mock mode)
export function emit(event: string, data?: unknown) {
  socket?.emit(event, data);
}
