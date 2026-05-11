import { Settings, Bell, Lock, Palette, Zap, ChevronRight } from 'lucide-react';
import { mockTeam } from '../../services/mockData';
import { Avatar } from '../../components/ui/Avatar';

const settingsSections = [
  {
    heading: 'Workspace',
    items: [
      { icon: Settings, label: 'General settings',       desc: 'Name, logo, and workspace preferences' },
      { icon: Bell,     label: 'Notifications',          desc: 'Configure alerts, sounds, and badges' },
      { icon: Lock,     label: 'Permissions & roles',    desc: 'Control what each role can do' },
    ],
  },
  {
    heading: 'Account',
    items: [
      { icon: Palette,  label: 'Appearance',             desc: 'Theme, density, and font size' },
      { icon: Zap,      label: 'Integrations',           desc: 'GitHub, Google Drive, Slack, and more' },
    ],
  },
];

export function SettingsView() {
  return (
    <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
      <header className="flex items-center gap-3 px-6 py-3.5 border-b border-cloud-100 bg-white flex-shrink-0">
        <Settings size={16} className="text-cloud-400" />
        <h2 className="font-display font-semibold text-cloud-900 text-sm">Settings</h2>
      </header>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-6 max-w-2xl space-y-8">
        {/* Workspace card */}
        <div className="card p-5 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-iris-500 text-white font-display font-bold text-xl flex items-center justify-center">
            {mockTeam.avatar}
          </div>
          <div className="flex-1">
            <div className="font-display font-bold text-cloud-900">{mockTeam.name}</div>
            <div className="text-sm text-cloud-500 capitalize">{mockTeam.plan} plan · 7 members</div>
          </div>
          <button className="btn-secondary text-xs py-2">Edit workspace</button>
        </div>

        {settingsSections.map((section) => (
          <div key={section.heading}>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-cloud-500 mb-3">
              {section.heading}
            </h3>
            <div className="card divide-y divide-cloud-50 overflow-hidden">
              {section.items.map((item) => (
                <button
                  key={item.label}
                  className="w-full flex items-center gap-4 px-5 py-4 hover:bg-cloud-50 transition-colors text-left group"
                >
                  <div className="w-9 h-9 rounded-xl bg-cloud-100 flex items-center justify-center group-hover:bg-iris-50 transition-colors">
                    <item.icon size={15} className="text-cloud-500 group-hover:text-iris-500 transition-colors" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-cloud-800">{item.label}</div>
                    <div className="text-xs text-cloud-400">{item.desc}</div>
                  </div>
                  <ChevronRight size={14} className="text-cloud-300 group-hover:text-cloud-500 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Integrations preview */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-cloud-500 mb-3">Connected apps</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { name: 'GitHub',       connected: true,  emoji: '🐙' },
              { name: 'Google Drive', connected: true,  emoji: '📁' },
              { name: 'Figma',        connected: false, emoji: '🎨' },
              { name: 'Notion',       connected: false, emoji: '📓' },
              { name: 'Jira',         connected: false, emoji: '🗂️' },
              { name: 'Slack Import', connected: false, emoji: '💬' },
            ].map((app) => (
              <div key={app.name} className="card p-4 flex flex-col items-center gap-2 text-center">
                <span className="text-2xl">{app.emoji}</span>
                <div className="text-xs font-semibold text-cloud-700">{app.name}</div>
                <span className={`badge text-[10px] ${app.connected ? 'badge-mint' : 'badge-cloud'}`}>
                  {app.connected ? 'Connected' : 'Connect'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
