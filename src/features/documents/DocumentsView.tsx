import { useState } from 'react';
import { FileText, Plus, Search, Clock, Users, Archive, ChevronRight, Edit3, Globe, Lock } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { mockUsers } from '../../services/mockData';
import { Avatar } from '../../components/ui/Avatar';
import { formatDocDate } from '../../utils/format';
import type { Document, DocStatus } from '../../types';

const statusConfig: Record<DocStatus, { label: string; class: string }> = {
  published: { label: 'Published', class: 'badge-mint' },
  draft:     { label: 'Draft',     class: 'badge-cloud' },
  archived:  { label: 'Archived',  class: 'bg-cloud-50 text-cloud-400 border border-cloud-200' },
};

function DocCard({ doc, onOpen }: { doc: Document; onOpen: () => void }) {
  const author = mockUsers.find((u) => u.id === doc.authorId);
  const collabs = doc.collaboratorIds.slice(0, 3).map((id) => mockUsers.find((u) => u.id === id)).filter(Boolean);
  const cfg = statusConfig[doc.status];

  return (
    <button
      onClick={onOpen}
      className="card-hover p-5 text-left group flex flex-col gap-3"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="w-9 h-9 rounded-xl bg-iris-50 border border-iris-100 flex items-center justify-center flex-shrink-0">
          <FileText size={16} className="text-iris-500" />
        </div>
        <span className={`badge ${cfg.class} flex-shrink-0`}>{cfg.label}</span>
      </div>

      <div>
        <h3 className="font-display font-semibold text-cloud-900 text-sm mb-1 group-hover:text-iris-600 transition-colors">
          {doc.title}
        </h3>
        <p className="text-xs text-cloud-400 line-clamp-2 leading-relaxed">
          {doc.content.replace(/^#+\s*/gm, '').split('\n').filter(Boolean)[1] ?? 'No preview available'}
        </p>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex -space-x-1">
          {author && <Avatar user={author} size="xs" />}
          {collabs.map((u) => u && <Avatar key={u.id} user={u} size="xs" />)}
        </div>
        <div className="flex items-center gap-1 text-[11px] text-cloud-400">
          <Clock size={10} />
          {formatDocDate(doc.updatedAt)}
        </div>
      </div>

      {doc.wordCount && (
        <div className="text-[11px] text-cloud-400 border-t border-cloud-50 pt-2">
          {doc.wordCount.toLocaleString()} words
        </div>
      )}
    </button>
  );
}

function DocEditor({ doc, onClose }: { doc: Document; onClose: () => void }) {
  const { updateDocument } = useAppStore();
  const [content, setContent] = useState(doc.content);
  const [title, setTitle] = useState(doc.title);
  const author = mockUsers.find((u) => u.id === doc.authorId);
  const collabs = doc.collaboratorIds.slice(0, 4).map((id) => mockUsers.find((u) => u.id === id)).filter(Boolean);

  const handleSave = () => {
    updateDocument(doc.id, { content, title });
    onClose();
  };

  return (
    <div className="flex flex-col h-full">
      {/* Editor header */}
      <div className="flex items-center gap-3 px-6 py-3.5 border-b border-cloud-100 bg-white flex-shrink-0">
        <button onClick={onClose} className="btn-ghost py-1.5 text-xs">
          ← Docs
        </button>
        <div className="h-4 w-px bg-cloud-200" />
        <input
          className="flex-1 font-display font-bold text-lg text-cloud-900 bg-transparent border-none outline-none placeholder-cloud-300"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Untitled document"
        />
        <div className="flex items-center gap-2">
          <div className="flex -space-x-1.5">
            {author && <Avatar user={author} size="xs" showPresence />}
            {collabs.map((u) => u && <Avatar key={u.id} user={u} size="xs" showPresence />)}
          </div>
          <span className={`badge ${statusConfig[doc.status].class} text-[10px]`}>{doc.status}</span>
          <button onClick={handleSave} className="btn-primary text-xs py-2">
            <Edit3 size={12} /> Save
          </button>
        </div>
      </div>

      {/* Editor body */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-8 py-10">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full min-h-[60vh] bg-transparent border-none outline-none resize-none text-sm text-cloud-700 leading-relaxed font-body placeholder-cloud-300"
            placeholder="Start writing…"
          />
        </div>
      </div>

      {/* Live cursors simulation */}
      <div className="px-6 py-2 border-t border-cloud-50 flex items-center gap-2 text-xs text-cloud-400">
        <div className="w-2 h-2 rounded-full bg-mint-400 animate-pulse-slow" />
        <span>{collabs[0]?.name ?? 'Priya'} is viewing</span>
      </div>
    </div>
  );
}

export function DocumentsView() {
  const { documents, createDocument } = useAppStore();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<DocStatus | 'all'>('all');
  const [openDoc, setOpenDoc] = useState<Document | null>(null);

  if (openDoc) {
    const live = documents.find((d) => d.id === openDoc.id) ?? openDoc;
    return <DocEditor doc={live} onClose={() => setOpenDoc(null)} />;
  }

  const filtered = documents.filter((d) => {
    const matchSearch = d.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || d.status === filter;
    return matchSearch && matchFilter;
  });

  const handleCreate = () => {
    const doc = createDocument('Untitled Document');
    setOpenDoc(doc);
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
      {/* Header */}
      <header className="flex items-center gap-3 px-6 py-3.5 border-b border-cloud-100 bg-white flex-shrink-0">
        <FileText size={16} className="text-cloud-400" />
        <h2 className="font-display font-semibold text-cloud-900 text-sm flex-1">Documents</h2>
        <button onClick={handleCreate} className="btn-primary text-xs py-2">
          <Plus size={13} /> New doc
        </button>
      </header>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-6 space-y-5">
        {/* Search + filter */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-cloud-400" />
            <input
              type="text"
              placeholder="Search documents…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-base pl-9 text-sm"
            />
          </div>
          <div className="flex gap-1">
            {(['all', 'published', 'draft', 'archived'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors capitalize ${
                  filter === f ? 'bg-iris-500 text-white' : 'bg-white border border-cloud-200 text-cloud-600 hover:bg-cloud-50'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Total docs', value: documents.length, icon: FileText, color: 'text-iris-500 bg-iris-50' },
            { label: 'Published', value: documents.filter((d) => d.status === 'published').length, icon: Globe, color: 'text-mint-500 bg-teal-50' },
            { label: 'Drafts', value: documents.filter((d) => d.status === 'draft').length, icon: Lock, color: 'text-amber-600 bg-amber-50' },
          ].map((s) => (
            <div key={s.label} className="card p-4 flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl ${s.color} flex items-center justify-center`}>
                <s.icon size={16} />
              </div>
              <div>
                <div className="text-xl font-display font-bold text-cloud-900">{s.value}</div>
                <div className="text-xs text-cloud-400">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Docs grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <FileText size={40} className="text-cloud-200 mb-3" />
            <p className="text-cloud-400 font-medium">No documents found</p>
            <button onClick={handleCreate} className="btn-primary mt-4 text-xs">
              <Plus size={13} /> Create document
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((doc) => (
              <DocCard key={doc.id} doc={doc} onOpen={() => setOpenDoc(doc)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
