import { Compass, Heart, Home, Search } from 'lucide-react';
import type { Section } from '@/data';

const ITEMS: { id: Section; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Главная', icon: Home },
  { id: 'adventures', label: 'Приключения', icon: Compass },
  { id: 'observe', label: 'Узнать бро', icon: Search },
  { id: 'care', label: 'Забота', icon: Heart },
];

export default function BottomNav({ section, onChange }: { section: Section; onChange: (section: Section) => void }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-charcoal-700/15 bg-paper-50/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-md items-stretch justify-around px-2 sm:max-w-5xl sm:px-8">
        {ITEMS.map(({ id, label, icon: Icon }) => {
          const active = section === id;
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              className={`relative flex min-h-[64px] flex-1 flex-col items-center justify-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.08em] transition-colors ${
                active ? 'text-charcoal-900' : 'text-charcoal-400 hover:text-olive-600'
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.4 : 1.7} />
              <span>{label}</span>
              {active && <span className="absolute bottom-1.5 h-0.5 w-8 bg-olive-600" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
