import { useState } from 'react';
import { ArrowLeft, Plus, Smile } from 'lucide-react';
import { HUSKY_PHOTO, MOOD_OPTIONS, MOOD_META } from '../data';
import type { Mood, Pet } from '../data';
import DiaryTimeline from './DiaryTimeline';

export default function DiaryView({ pet, onBack }: { pet: Pet; onBack: () => void }) {
  const [entries, setEntries] = useState(pet.entries);
  const [mood, setMood] = useState<Mood>('Радость');
  return (
    <div className="flex flex-col gap-8 sm:gap-10">
      <button
        onClick={onBack}
        className="group inline-flex w-fit items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-charcoal-500 transition-colors hover:text-tobacco-500"
      >
        <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
        Все питомцы
      </button>

      <div className="relative overflow-hidden">
        <img src={pet.photo || HUSKY_PHOTO} alt={pet.name} className="h-64 w-full object-cover sm:h-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/70 via-charcoal-900/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-block bg-paper-50/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-charcoal-600">
              {pet.species}
            </span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-paper-50 leading-tight">{pet.name}</h2>
            <p className="mt-1 text-sm text-paper-50/85">
              {pet.breed} · {pet.age}
            </p>
          </div>
          <p className="hidden sm:block font-serif italic text-lg text-paper-50/90 max-w-xs text-right">
            {pet.tagline}
          </p>
        </div>
      </div>

      <section className="flex flex-col gap-4">
        <h3 className="border-t border-charcoal-700/10 pt-6 font-serif text-3xl font-medium text-charcoal-900">Дневник</h3>

        <form
          className="flex flex-col gap-4 border border-charcoal-400/20 bg-white p-6"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            const title = String(fd.get('title') ?? '').trim();
            const text = String(fd.get('text') ?? '').trim();
            if (!title) return;
            setEntries((prev) => [
              {
                id: `entry-${Date.now()}`,
                date: 'Сегодня',
                title,
                text,
                mood,
              },
              ...prev,
            ]);
            e.currentTarget.reset();
            setMood('Радость');
          }}
        >
          <div className="flex flex-wrap gap-2">
            {MOOD_OPTIONS.map((option) => {
              const meta = MOOD_META[option];
              const active = option === mood;
              return (
                <button
                  type="button"
                  key={option}
                  onClick={() => setMood(option)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-all duration-200 ${
                    active
                      ? `${meta.classes} ring-1 ring-charcoal-700/30`
                      : 'bg-paper-100 text-charcoal-500 hover:bg-olive-100 hover:text-olive-600'
                  }`}
                >
                  <meta.icon className="h-3.5 w-3.5" />
                  {option}
                </button>
              );
            })}
          </div>
          <input
            name="title"
            required
            placeholder="Заголовок записи…"
            className="w-full rounded-none border border-charcoal-400/30 px-4 py-3 text-charcoal-900 placeholder:text-charcoal-400/50 outline-none transition-colors focus:border-olive-500"
          />
          <textarea
            name="text"
            rows={3}
            placeholder="Что запомнилось сегодня? Маленькая деталь, привычка, забавный момент…"
            className="w-full resize-none rounded-none border border-charcoal-400/30 px-4 py-3 text-charcoal-900 placeholder:text-charcoal-400/50 outline-none transition-colors focus:border-olive-500"
          />
          <button
            type="submit"
            className="inline-flex w-fit items-center gap-2 bg-charcoal-900 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-paper-50 transition-colors duration-300 hover:bg-olive-600 active:scale-[0.99]"
          >
            <Plus className="h-4 w-4" />
            Записать в дневник
          </button>
        </form>

        <DiaryTimeline entries={entries} />
      </section>

      <p className="flex items-center justify-center gap-2 pb-4 text-[11px] uppercase tracking-[0.18em] text-charcoal-400">
        <Smile className="h-3.5 w-3.5" />
        Записи сохраняются, пока открыт дневник
      </p>
    </div>
  );
}
