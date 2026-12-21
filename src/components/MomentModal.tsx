import { X } from 'lucide-react';
import type { Moment } from '@/data';

export default function MomentModal({ moment, onClose }: { moment: Moment | null; onClose: () => void }) {
  if (!moment) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal-900/55 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}>
      <article className="max-h-[92vh] w-full max-w-lg overflow-y-auto bg-paper-50 sm:max-h-[85vh]" onClick={(event) => event.stopPropagation()}>
        <div className="relative">
          <img src={moment.image} alt={moment.title} className="h-64 w-full object-cover sm:h-80" />
          <button onClick={onClose} aria-label="Закрыть" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center bg-paper-50/95 text-charcoal-700 transition-colors hover:text-tobacco-500">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-6 sm:p-8">
          <time className="text-[10px] font-bold uppercase tracking-[0.24em] text-tobacco-500">{moment.date}</time>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-charcoal-900">{moment.title}</h2>
          {moment.description && <p className="mt-4 text-sm leading-relaxed text-charcoal-600">{moment.description}</p>}
        </div>
      </article>
    </div>
  );
}
