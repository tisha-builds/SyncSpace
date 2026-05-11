import { Sidebar } from '../components/Sidebar/Sidebar';
import { ChatPanel } from '../features/chat/ChatPanel';
import { DocumentsView } from '../features/documents/DocumentsView';
import { MembersView } from '../features/members/MembersView';
import { SettingsView } from '../features/members/SettingsView';
import { useAppStore } from '../store/useAppStore';

export function AppLayout() {
  const { activeView } = useAppStore();

  return (
    <div className="flex h-screen overflow-hidden bg-cloud-50">
      <Sidebar />
      <main className="flex-1 flex min-w-0 bg-white">
        {activeView === 'chat'      && <ChatPanel />}
        {activeView === 'documents' && <DocumentsView />}
        {activeView === 'members'   && <MembersView />}
        {activeView === 'settings'  && <SettingsView />}
      </main>
    </div>
  );
}
