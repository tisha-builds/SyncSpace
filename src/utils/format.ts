import { formatDistanceToNow, format, isToday, isYesterday } from 'date-fns';

export function formatMessageTime(iso: string): string {
  const d = new Date(iso);
  if (isToday(d)) return format(d, 'h:mm a');
  if (isYesterday(d)) return `Yesterday ${format(d, 'h:mm a')}`;
  return format(d, 'MMM d, h:mm a');
}

export function formatRelative(iso: string): string {
  return formatDistanceToNow(new Date(iso), { addSuffix: true });
}

export function formatDocDate(iso: string): string {
  const d = new Date(iso);
  if (isToday(d)) return `Today at ${format(d, 'h:mm a')}`;
  if (isYesterday(d)) return `Yesterday at ${format(d, 'h:mm a')}`;
  return format(d, 'MMM d, yyyy');
}

export function groupMessagesByDate(messages: { timestamp: string }[]) {
  const groups: Record<string, typeof messages> = {};
  for (const msg of messages) {
    const d = new Date(msg.timestamp);
    const key = isToday(d) ? 'Today' : isYesterday(d) ? 'Yesterday' : format(d, 'MMMM d, yyyy');
    if (!groups[key]) groups[key] = [];
    groups[key].push(msg);
  }
  return groups;
}

export function getWordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}
