import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { observationSymbol, pickObservationSymbol } from '@/data';
import type { Observation, Pet } from '@/data';
import AppHeader from '@/components/AppHeader';

const PREVIEW_LIMIT = 130;

const BANNER_TEXT = [
  'У каждого животного свой характер, привычки и маленькие странности. Здесь можно собирать наблюдения обо всём, что вы замечаете в своём друге.',
];

const BANNER_EXAMPLES = [
  'Любит спать на спине, раскинув лапы.',
  'Сам выбирает маршрут на прогулке.',
  'Радуется поездкам на машине.',
  'Не любит, когда прерывают его дневной сон.',
];

const BANNER_EPILOGUE = 'Записывайте даже самые маленькие особенности. Со временем из этих наблюдений сложится удивительная история характера вашего бро. Возможно, вы обнаружите то, чего раньше не замечали.';

export default function ObserveScreen({ pet, observations, onSave, onDelete, onAssignSymbols, onBack }: { pet: Pet; observations: Observation[]; onSave: (observation: Observation) => void; onDelete: (id: string) => void; onAssignSymbols: (assignments: Record<string, string>) => void; onBack: () => void }) {
  const [editing, setEditing] = useState<Observation | null | undefined>(undefined);
  const [infoOpen, setInfoOpen] = useState(false);
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const missingSymbols = observations.filter((observation) => !observation.symbol);

  useEffect(() => {
    if (missingSymbols.length === 0) return;
    let previousId: string | undefined;
    const assignments: Record<string, string> = {};
    for (const observation of missingSymbols) {
      const symbol = pickObservationSymbol(previousId);
      assignments[observation.id] = symbol;
      previousId = symbol;
    }
    onAssignSymbols(assignments);
  }, [missingSymbols, onAssignSymbols]);

  const toggleExpanded = (id: string) => setExpandedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  return (
    <>
      <AppHeader section="observe" onBack={onBack} />
      <main className="flex flex-col gap-6 px-5 pb-10 pt-3 sm:gap-8 sm:px-8 sm:pt-6">
        <button onClick={() => setInfoOpen(true)} className="group relative overflow-hidden bg-charcoal-700 px-6 py-8 text-left transition-colors hover:bg-charcoal-900 sm:px-8 sm:py-10">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-paper-50/80">Подсказка</span>
          <h2 className="mt-2 font-serif text-3xl leading-tight text-paper-50 sm:text-4xl">Узнавайте своего бро</h2>
          <p className="mt-2 text-sm text-paper-50/80">Нажмите, чтобы узнать, для чего этот раздел.</p>
        </button>

        <div className="flex justify-start"><button onClick={() => setEditing(null)} className="inline-flex items-center gap-2 rounded-full bg-olive-600 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-paper-50 hover:bg-olive-500"><Plus className="h-4 w-4" />Добавить наблюдение</button></div>

        <section className="border border-charcoal-700/15 bg-paper-100/65 p-5 sm:p-7"><div className="mb-4 flex items-end justify-between border-b border-charcoal-700/15 pb-3"><h2 className="font-serif text-2xl text-charcoal-900 sm:text-3xl">Особенности {pet.name}</h2><span className="text-[10px] uppercase tracking-[0.16em] text-charcoal-400">{observations.length} заметок</span></div><div className="divide-y divide-charcoal-700/10">{observations.length === 0 ? <p className="py-8 text-center text-sm text-charcoal-500">Пока нет наблюдений. Первая особенность обычно находится случайно.</p> : observations.map((observation) => { const Icon = observationSymbol(observation.symbol); const expanded = expandedIds.includes(observation.id); const needsTruncation = (observation.comment?.length ?? 0) > PREVIEW_LIMIT; return <article key={observation.id} className="flex items-start gap-4 py-4 first:pt-2"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-charcoal-400/35 text-charcoal-700"><Icon className="h-5 w-5" strokeWidth={1.5} /></span><div className="min-w-0 flex-1"><p className="text-sm font-medium leading-relaxed text-charcoal-700">{observation.text}</p>{observation.comment && (expanded || !needsTruncation ? <p className="mt-1 text-xs leading-relaxed italic text-charcoal-400">{observation.comment}</p> : <><p className="mt-1 text-xs leading-relaxed italic text-charcoal-400">{observation.comment.slice(0, PREVIEW_LIMIT).trimEnd()}…</p><button onClick={() => toggleExpanded(observation.id)} className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-olive-600 hover:text-tobacco-500">Читать полностью</button></>)}{expanded && needsTruncation && <button onClick={() => toggleExpanded(observation.id)} className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-olive-600 hover:text-tobacco-500">Свернуть</button>}<div className="mt-2 flex gap-2"><button onClick={() => setEditing(observation)} aria-label="Изменить наблюдение" className="text-charcoal-400 hover:text-olive-600"><Pencil className="h-4 w-4" /></button><button onClick={() => setConfirmingId(observation.id)} aria-label="Удалить наблюдение" className="text-charcoal-400 hover:text-tobacco-500"><Trash2 className="h-4 w-4" /></button></div></div></article>; })}</div></section>
      </main>

      {infoOpen && <div className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal-900/55 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => setInfoOpen(false)}><article className="max-h-[92vh] w-full max-w-lg overflow-y-auto bg-paper-50" onClick={(event) => event.stopPropagation()}><div className="flex items-start justify-between border-b border-charcoal-700/10 px-6 py-5 sm:px-8"><div><p className="text-[10px] font-bold uppercase tracking-[0.3em] text-tobacco-500">Подсказка</p><h2 className="mt-1 font-serif text-3xl text-charcoal-900">Узнавайте своего бро</h2></div><button onClick={() => setInfoOpen(false)} aria-label="Закрыть подсказку" className="flex h-9 w-9 items-center justify-center border border-charcoal-400/30 text-charcoal-500 hover:text-tobacco-500"><X className="h-4 w-4" /></button></div><div className="flex flex-col gap-4 px-6 py-6 text-sm leading-relaxed text-charcoal-600 sm:px-8 sm:py-8"><p>{BANNER_TEXT[0]}</p><p className="font-medium text-charcoal-700">Например:</p><ul className="flex flex-col gap-2 border-l-2 border-olive-500/40 pl-4">{BANNER_EXAMPLES.map((example) => <li key={example}>{example}</li>)}</ul><p>{BANNER_EPILOGUE}</p></div><div className="border-t border-charcoal-700/10 px-6 py-5 sm:px-8"><button onClick={() => setInfoOpen(false)} className="w-full bg-charcoal-900 px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-paper-50 hover:bg-olive-600">Вернуться к наблюдениям</button></div></article></div>}

      {confirmingId && <div className="fixed inset-0 z-[60] flex items-end justify-center bg-charcoal-900/55 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => setConfirmingId(null)}><div className="w-full max-w-sm bg-paper-50 p-6 sm:p-8" onClick={(event) => event.stopPropagation()}><h2 className="font-serif text-2xl text-charcoal-900">Удалить это наблюдение?</h2><div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"><button onClick={() => setConfirmingId(null)} className="px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-charcoal-500 hover:text-charcoal-900">Отмена</button><button onClick={() => { onDelete(confirmingId); setConfirmingId(null); }} className="bg-charcoal-900 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-paper-50 hover:bg-red-700">Удалить</button></div></div></div>}

      {editing !== undefined && <ObservationModal observation={editing} previousSymbol={observations[0]?.symbol} onClose={() => setEditing(undefined)} onSave={(observation) => { onSave(observation); setEditing(undefined); }} />}
    </>
  );
}

function ObservationModal({ observation, previousSymbol, onClose, onSave }: { observation: Observation | null; previousSymbol: string | undefined; onClose: () => void; onSave: (observation: Observation) => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal-900/55 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}><div className="w-full max-w-lg bg-paper-50" onClick={(event) => event.stopPropagation()}><div className="flex items-start justify-between border-b border-charcoal-700/10 p-6"><div><p className="text-[10px] font-bold uppercase tracking-[0.25em] text-tobacco-500">Личная заметка</p><h2 className="mt-1 font-serif text-3xl text-charcoal-900">{observation ? 'Изменить наблюдение' : 'Новое наблюдение'}</h2></div><button onClick={onClose} aria-label="Закрыть" className="text-charcoal-400"><X className="h-5 w-5" /></button></div><form key={observation?.id ?? 'new'} className="flex flex-col gap-5 p-6" onSubmit={(event) => { event.preventDefault(); const form = new FormData(event.currentTarget); onSave({ id: observation?.id ?? `observation-${Date.now()}`, text: String(form.get('text') ?? '').trim(), comment: String(form.get('comment') ?? '').trim(), image: observation?.image, symbol: observation?.symbol ?? pickObservationSymbol(previousSymbol) }); }}><div><label htmlFor="observation-text" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.22em] text-charcoal-500">Название наблюдения</label><input id="observation-text" name="text" required defaultValue={observation?.text} placeholder="Сам выбирает маршрут" className="w-full border border-charcoal-400/30 bg-white px-4 py-3 text-sm text-charcoal-900 outline-none placeholder:text-charcoal-400/60 focus:border-olive-600" /></div><div><label htmlFor="observation-comment" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.22em] text-charcoal-500">Подробнее</label><textarea id="observation-comment" name="comment" defaultValue={observation?.comment} rows={5} placeholder="Что именно вы заметили и как это проявляется" className="w-full resize-none border border-charcoal-400/30 bg-white px-4 py-3 text-sm text-charcoal-900 outline-none placeholder:text-charcoal-400/60 focus:border-olive-600" /></div><button type="submit" className="bg-charcoal-900 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-paper-50 hover:bg-olive-600">Сохранить наблюдение</button></form></div></div>
  );
}
