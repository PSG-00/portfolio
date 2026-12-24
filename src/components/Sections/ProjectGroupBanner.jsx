import React from 'react';
import { FolderOpen } from 'lucide-react';

export default function ProjectGroupBanner({ id, label, title, count }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200/70 dark:border-slate-800">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-sm bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
          <FolderOpen size={20} aria-hidden="true" />
        </div>
        <div>
          <span className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">{label}</span>
          <h3 id={id} className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h3>
        </div>
      </div>
      <span className="text-xs font-mono text-slate-400">Total {count} Projects</span>
    </header>
  );
}
