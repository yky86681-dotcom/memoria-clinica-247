import { Bookmark, GraduationCap, Wrench, Zap } from 'lucide-react';
import { AppTab } from '../types/curriculum';

interface BottomNavProps {
  activeTab: AppTab;
  savedCount: number;
  onChangeTab: (tab: AppTab) => void;
}

export function BottomNav({ activeTab, savedCount, onChangeTab }: BottomNavProps) {
  const tabs: Array<{
    id: AppTab;
    label: string;
    icon: typeof GraduationCap;
    count?: number;
  }> = [
    { id: 'semesters', label: 'Por Semestre', icon: GraduationCap },
    { id: 'quick', label: 'Consulta Rápida', icon: Zap },
    { id: 'tools', label: 'Herramientas', icon: Wrench },
    { id: 'saved', label: 'Mis Guardados', icon: Bookmark, count: savedCount },
  ];

  return (
    <nav
      aria-label="Navegación principal"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90"
    >
      <div className="max-w-4xl mx-auto grid grid-cols-4 h-16 px-1 sm:px-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1D4ED8] ${
                isActive ? 'text-[#1D4ED8]' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <div className="relative flex items-center justify-center">
                <Icon
                  className={`w-[21px] h-[21px] ${isActive ? 'stroke-[2.25]' : 'stroke-[1.75]'}`}
                  aria-hidden="true"
                />
                {typeof tab.count === 'number' && tab.count > 0 && (
                  <span className="ml-1 text-[11px] font-bold tabular-nums text-[#1D4ED8]">
                    {tab.count}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] sm:text-[11px] tracking-tight whitespace-nowrap truncate max-w-full px-1 ${
                  isActive ? 'font-bold text-[#1D4ED8]' : 'font-medium'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
