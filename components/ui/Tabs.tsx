'use client';

import { cn } from '@/lib/format';

interface Tab {
  id: string;
  label: string;
  count?: number;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export function Tabs({ tabs, activeTab, onChange, className }: TabsProps) {
  return (
    <div className={cn('flex items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-100', className)}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 whitespace-nowrap',
            activeTab === tab.id
              ? 'bg-white text-slate-900 shadow-sm border border-slate-100'
              : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
          )}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span
              className={cn(
                'text-xs rounded-full px-1.5 py-0.5 min-w-[18px] text-center leading-none',
                activeTab === tab.id
                  ? 'bg-green-50 text-green-700'
                  : 'bg-slate-200 text-slate-500'
              )}
            >
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

// ─── Vertical Settings Tabs ─────────────────────────────────────────────────

interface VerticalTabsProps {
  tabs: { id: string; label: string; icon?: React.ReactNode }[];
  activeTab: string;
  onChange: (id: string) => void;
}

export function VerticalTabs({ tabs, activeTab, onChange }: VerticalTabsProps) {
  return (
    <div className="flex flex-col gap-0.5">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={cn(
            'flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-left transition-all',
            activeTab === tab.id
              ? 'bg-green-50 text-green-700 border border-green-100'
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
          )}
        >
          {tab.icon && <span>{tab.icon}</span>}
          {tab.label}
        </button>
      ))}
    </div>
  );
}
