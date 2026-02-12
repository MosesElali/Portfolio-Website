"use client";

import { navigationTabs } from "@/lib/data";

interface NavigationProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export default function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md border-b border-cyan-500/20 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-mono font-bold text-cyan-400">
            {"<Moses Portfolio/>"}
          </div>
          <div className="flex gap-1 bg-slate-800/50 rounded-lg p-1">
            {navigationTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`px-4 py-2 rounded-md font-mono text-sm transition-all ${
                  activeTab === tab.id
                    ? "bg-cyan-500 text-slate-900 shadow-lg shadow-cyan-500/50"
                    : "text-slate-300 hover:text-cyan-400 hover:bg-slate-700/50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
