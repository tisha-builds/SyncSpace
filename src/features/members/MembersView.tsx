import { useState } from 'react';
import { Users, Search, Plus, Shield, Crown, Eye, UserCheck } from 'lucide-react';
import { mockUsers } from '../../services/mockData';
import { Avatar } from '../../components/ui/Avatar';
import type { Role, PresenceStatus } from '../../types';

const roleConfig: Record<Role, { label: string; icon: React.ElementType; color: string }> = {
  owner:  { label: 'Owner',  icon: Crown,     color: 'text-amber-600 bg-amber-50 border-amber-200' },
  admin:  { label: 'Admin',  icon: Shield,    color: 'text-iris-600 bg-iris-50 border-iris-200' },
  member: { label: 'Member', icon: UserCheck, color: 'text-cloud-600 bg-cloud-100 border-cloud-200' },
  guest:  { label: 'Guest',  icon: Eye,       color: 'text-teal-600 bg-teal-50 border-teal-200' },
};

const presenceLabel: Record<PresenceStatus, string> = {
  online: 'Active now',
  away: 'Away',
  offline: 'Offline',
};

export function MembersView() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<Role | 'all'>('all');

  const filtered = mockUsers.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
                        u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const onlineCount = mockUsers.filter((u) => u.presence === 'online').length;

  return (
    <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
      {/* Header */}
      <header className="flex items-center gap-3 px-6 py-3.5 border-b border-cloud-100 bg-white flex-shrink-0">
        <Users size={16} className="text-cloud-400" />
        <h2 className="font-display font-semibold text-cloud-900 text-sm flex-1">Members</h2>
        <button className="btn-primary text-xs py-2">
          <Plus size={13} /> Invite
        </button>
      </header>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-6 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: 'Total members', value: mockUsers.length },
            { label: 'Online now',    value: onlineCount },
            { label: 'Admins',        value: mockUsers.filter((u) => u.role === 'admin' || u.role === 'owner').length },
            { label: 'Guests',        value: mockUsers.filter((u) => u.role === 'guest').length },
          ].map((s) => (
            <div key={s.label} className="card p-4 text-center">
              <div className="text-2xl font-display font-bold text-cloud-900">{s.value}</div>
              <div className="text-xs text-cloud-400 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search + filter */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-cloud-400" />
            <input
              type="text"
              placeholder="Search members…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-base pl-9 text-sm"
            />
          </div>
          <div className="flex gap-1">
            {(['all', 'owner', 'admin', 'member', 'guest'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRoleFilter(r)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors capitalize ${
                  roleFilter === r
                    ? 'bg-iris-500 text-white'
                    : 'bg-white border border-cloud-200 text-cloud-600 hover:bg-cloud-50'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Members list */}
        <div className="card overflow-hidden">
          <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 px-5 py-3 border-b border-cloud-50 text-xs font-semibold uppercase tracking-wide text-cloud-400">
            <span>Member</span>
            <span>Role</span>
            <span>Status</span>
            <span>Joined</span>
          </div>
          <div className="divide-y divide-cloud-50">
            {filtered.map((user) => {
              const roleCfg = roleConfig[user.role];
              const RoleIcon = roleCfg.icon;
              return (
                <div key={user.id} className="grid grid-cols-[1fr_auto_auto_auto] gap-4 items-center px-5 py-3.5 hover:bg-cloud-50/50 transition-colors">
                  {/* User */}
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar user={user} size="md" showPresence />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-cloud-800 truncate">{user.name}</div>
                      <div className="text-xs text-cloud-400 truncate">{user.email}</div>
                    </div>
                  </div>

                  {/* Role */}
                  <span className={`badge border text-[11px] ${roleCfg.color} flex items-center gap-1`}>
                    <RoleIcon size={9} />
                    {roleCfg.label}
                  </span>

                  {/* Presence */}
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${
                      user.presence === 'online' ? 'bg-mint-400' :
                      user.presence === 'away'   ? 'bg-amber-400' :
                                                   'bg-cloud-300'
                    }`} />
                    <span className="text-xs text-cloud-500">{presenceLabel[user.presence]}</span>
                  </div>

                  {/* Joined */}
                  <span className="text-xs text-cloud-400 whitespace-nowrap">
                    {new Date(user.joinedAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
