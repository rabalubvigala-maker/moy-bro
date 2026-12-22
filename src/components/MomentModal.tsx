import { PawPrint, Pencil, Trash2, X } from 'lucide-react';
import type { Moment } from '@/data';

export default function MomentModal({ moment, onClose, onEdit, onDelete }: { moment: Moment | null; onClose: () => void; onEdit: (moment: Moment) => void; onDelete: (id: string) => void }) {
  if (!moment) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal-900/55 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}>
      <article className="max-h-[92vh] w-full max-w-lg overflow-y-auto bg-paper-50 sm:max-h-[85vh]" onClick={(event) => event.stopPropagation()}>
        <div className="relative">
          {moment.image ? <img src={moment.image} alt={moment.title} className="h-64 w-full object-cover sm:h-80" /> : <div className="flex h-28 w-full items-center justify-center bg-charcoal-700 sm:h-32"><PawPrint className="h-10 w-10 text-paper-50/70" strokeWidth={1.2} /></div>}
          {moment.isExample && <span className="absolute left-4 top-4 bg-charcoal-900/85 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-paper-50">Пример</span>}
          <div className="absolute right-4 top-4 flex gap-2">
            <button onClick={() => onEdit(moment)} aria-label="Редактировать момент" className="flex h-9 w-9 items-center justify-center bg-paper-50/95 text-charcoal-700 transition-colors hover:text-tobacco-500">
              <Pencil className="h-4 w-4" />
            </button>
            <button
              onClick={() => {
                if (window.confirm('Удалить этот эпизод? Восстановить его будет нельзя.')) onDelete(moment.id);
              }}
              aria-label="Удалить эпизод"
              className="flex h-9 w-9 items-center justify-center bg-paper-50/95 text-charcoal-700 transition-colors hover:text-red-700"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <button onClick={onClose} aria-label="Закрыть" className="flex h-9 w-9 items-center justify-center bg-paper-50/95 text-charcoal-700 transition-colors hover:text-tobacco-500">
              <X className="h-4 w-4" />
            </button>
          </div>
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
