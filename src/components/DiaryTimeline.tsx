import { PawPrint, Smile } from 'lucide-react';
import { MOOD_META } from '../data';
import type { DiaryEntry } from '../data';
export default function DiaryTimeline({ entries }: { entries: DiaryEntry[] }) {
  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 border border-dashed border-charcoal-400/40 bg-paper-100/60 px-6 py-12 text-center">
        <span className="flex h-11 w-11 items-center justify-center border border-charcoal-400/30 text-charcoal-500">
          <Smile className="h-4 w-4" />
        </span>
        <p className="font-serif text-xl text-charcoal-900">Здесь пока тихо</p>
        <p className="text-sm text-ink-400 max-w-[34ch] leading-relaxed">
          Первая запись появится здесь — достаточно добавить её в поле выше
        </p>
      </div>
    );
  }

  return (
    <ol className="relative flex flex-col gap-5 before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-px before:bg-sage-200">
      {entries.map((entry) => {
        const mood = MOOD_META[entry.mood];
        return (
          <li key={entry.id} className="relative pl-8">
            <span className="absolute left-0 top-4 flex h-[15px] w-[15px] items-center justify-center rounded-full bg-olive-500 ring-4 ring-paper-50">
              <PawPrint className="h-2 w-2 text-paper-50" strokeWidth={3} />
            </span>
            <article className="border border-charcoal-400/20 bg-white p-6 transition-colors duration-300 hover:border-tobacco-500/40">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <time className="text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal-400">{entry.date}</time>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${mood.classes}`}
                >
                  <mood.icon className="h-3 w-3" />
                  {entry.mood}
                </span>
              </div>
              <h4 className="mt-3 font-serif text-2xl font-medium text-charcoal-900 leading-tight">{entry.title}</h4>
              <p className="mt-2 text-sm text-ink-500 leading-relaxed">{entry.text}</p>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
