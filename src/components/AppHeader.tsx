import { ArrowLeft } from 'lucide-react';
import type { Section } from '@/data';

const TITLES: Record<Section, { title: string; subtitle: string }> = {
  home: { title: 'Мой бро', subtitle: 'Большая история дружбы.' },
  adventures: { title: 'Приключения', subtitle: 'Идеи для совместных открытий.' },
  observe: { title: 'Характер', subtitle: 'Замечать. Понимать. Быть рядом.' },
};

export default function AppHeader({ section, onBack }: { section: Section; onBack?: () => void }) {
  const content = TITLES[section];
  return (
    <header className="flex items-start justify-between gap-4 px-5 pb-2 pt-5 sm:px-8 sm:pt-8">
      {section === 'home' ? <div className="w-9" /> : <button aria-label="На главную" onClick={onBack ?? (() => window.scrollTo({ top: 0, behavior: 'smooth' }))} className="mt-1 text-charcoal-700 hover:text-olive-600"><ArrowLeft className="h-5 w-5" /></button>}
      <div className="min-w-0 flex-1 text-center">
        <h1 className="font-serif text-3xl leading-none text-charcoal-900 sm:text-4xl">{content.title}</h1>
        <p className="mt-2 text-[12px] text-charcoal-500 sm:text-sm">{content.subtitle}</p>
      </div>
      <div className="w-5" />
    </header>
  );
}
