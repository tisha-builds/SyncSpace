import type { User, PresenceStatus } from '../../types';

interface AvatarProps {
  user?: User;
  initials?: string;
  color?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showPresence?: boolean;
  presence?: PresenceStatus;
}

const sizeMap = {
  xs: 'w-6 h-6 text-[10px]',
  sm: 'w-7 h-7 text-xs',
  md: 'w-8 h-8 text-sm',
  lg: 'w-10 h-10 text-base',
};

const dotSizeMap = {
  xs: 'w-1.5 h-1.5 -right-0.5 -bottom-0.5',
  sm: 'w-2 h-2 -right-0.5 -bottom-0.5',
  md: 'w-2.5 h-2.5 right-0 bottom-0',
  lg: 'w-3 h-3 right-0 bottom-0',
};

const presenceColorMap: Record<PresenceStatus, string> = {
  online: 'bg-mint-400',
  away: 'bg-amber-400',
  offline: 'bg-cloud-300',
};

export function Avatar({
  user,
  initials,
  color,
  size = 'md',
  showPresence = false,
  presence,
}: AvatarProps) {
  const label = user?.avatar ?? initials ?? '?';
  const bg = user?.avatarColor ?? color ?? '#5060ee';
  const pStatus = user?.presence ?? presence ?? 'offline';

  return (
    <div className={`relative flex-shrink-0 rounded-full flex items-center justify-center font-display font-semibold text-white select-none ${sizeMap[size]}`}
      style={{ backgroundColor: bg }}
    >
      {label}
      {showPresence && (
        <span
          className={`absolute border-2 border-white rounded-full ${dotSizeMap[size]} ${presenceColorMap[pStatus]}`}
        />
      )}
    </div>
  );
}
