import { useState } from 'react';
import { Check, Heart, ImagePlus, TriangleAlert, X } from 'lucide-react';
import type { Adventure } from '@/data';
import AppHeader from '@/components/AppHeader';
import ImageCropper from '@/components/ImageCropper';
import { useImagePicker } from '@/hooks/useImagePicker';

type Filter = 'all' | 'favorites' | 'completed';

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'favorites', label: 'Избранное' },
  { id: 'completed', label: 'Выполненные' },
];

const INFO_TEXT = [
  'Здесь собраны идеи, которые помогут вам провести время вместе, попробовать что-то новое и наполнить вашу дружбу общими впечатлениями.',
  'Выбирайте то, что вам по душе, добавляйте идеи в избранное и отмечайте приключения, которые уже случились.',
  'Никаких дедлайнов и обязательств. Не нужно выполнять всё по списку. Это не план и не соревнование, а просто возможность открывать друг с другом что-то новое.',
];

export default function AdventuresScreen({ adventures, favoriteIds, completedIds, completionPhotos, onToggleFavorite, onToggleCompleted, onSaveCompletionPhoto, onBack }: { adventures: Adventure[]; favoriteIds: string[]; completedIds: string[]; completionPhotos: Record<string, string>; onToggleFavorite: (id: string) => void; onToggleCompleted: (id: string) => void; onSaveCompletionPhoto: (id: string, image: string) => void; onBack: () => void }) {
  const [selected, setSelected] = useState<Adventure | null>(null);
  const [cropSource, setCropSource] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [infoOpen, setInfoOpen] = useState(false);
  const { error, pick } = useImagePicker();

  const visibleAdventures = adventures.filter((adventure) => {
    if (filter === 'favorites') return favoriteIds.includes(adventure.id);
    if (filter === 'completed') return completedIds.includes(adventure.id);
    return true;
  });

  return (
    <>
      <AppHeader section="adventures" onBack={onBack} />
      <main className="flex flex-col gap-6 px-5 pb-10 pt-3 sm:gap-8 sm:px-8 sm:pt-6">
        <div className="flex items-end justify-between border-b border-charcoal-700/15 pb-4"><div><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-tobacco-500">Вместе интереснее</p><p className="mt-2 text-sm text-charcoal-500">Ничего обязательного. Только идеи, к которым хочется вернуться.</p></div><div className="shrink-0 text-right"><strong className="font-serif text-3xl font-normal text-charcoal-900">{completedIds.length}</strong><p className="text-[9px] uppercase tracking-[0.16em] text-charcoal-400">из {adventures.length} идей</p></div></div>

        <button onClick={() => setInfoOpen(true)} className="group relative overflow-hidden bg-olive-600 px-6 py-8 text-left transition-colors hover:bg-olive-500 sm:px-8 sm:py-10">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-paper-50/80">Подсказка</span>
          <h2 className="mt-2 font-serif text-3xl leading-tight text-paper-50 sm:text-4xl">Это наше приключение</h2>
          <p className="mt-2 text-sm text-paper-50/80">Нажмите, чтобы узнать, как устроен этот раздел.</p>
        </button>

        <div className="flex gap-2">
          {FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setFilter(item.id)}
                aria-pressed={active}
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors ${active ? 'bg-charcoal-900 text-paper-50' : 'border border-charcoal-400/40 text-charcoal-500 hover:text-charcoal-900'}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2">{visibleAdventures.length === 0 ? <div className="border border-dashed border-charcoal-400/50 bg-paper-100/60 px-5 py-8 text-center text-sm text-charcoal-500">{filter === 'favorites' ? 'Пока нет избранных идей. Добавьте их сердечком.' : 'Пока нет выполненных приключений. Всё впереди.'}</div> : visibleAdventures.map((adventure) => { const favorite = favoriteIds.includes(adventure.id); const completed = completedIds.includes(adventure.id); const number = adventures.indexOf(adventure) + 1; return <article key={adventure.id} className={`flex items-center gap-3 border bg-paper-100/70 p-2 transition-colors sm:gap-4 sm:p-3 ${completed ? 'border-olive-500/50' : 'border-charcoal-700/10'}`}><button onClick={() => setSelected(adventure)} className="flex min-w-0 flex-1 items-center gap-3 text-left sm:gap-4"><img src={adventure.image} alt="" className="h-20 w-24 shrink-0 object-cover sm:h-24 sm:w-32" /><span className="min-w-0"><span className="block text-[9px] font-bold uppercase tracking-[0.18em] text-charcoal-400">{String(number).padStart(2, '0')}</span><strong className="mt-1 block font-serif text-lg leading-tight text-charcoal-900 sm:text-xl">{adventure.title}</strong><span className="mt-1 block text-xs leading-snug text-charcoal-500">{adventure.description}</span></span></button><div className="flex shrink-0 flex-col items-center gap-3 pr-1"><button onClick={() => onToggleFavorite(adventure.id)} aria-label={favorite ? 'Убрать из избранного' : 'Добавить в избранное'} className={favorite ? 'text-tobacco-500' : 'text-charcoal-400 hover:text-tobacco-500'}><Heart className="h-5 w-5" fill={favorite ? 'currentColor' : 'none'} /></button><button onClick={() => onToggleCompleted(adventure.id)} aria-label={completed ? 'Отметить как незавершённое' : 'Отметить как выполненное'} className={`flex h-5 w-5 items-center justify-center border ${completed ? 'border-olive-600 bg-olive-600 text-paper-50' : 'border-charcoal-400 text-transparent hover:border-olive-600'}`}><Check className="h-3.5 w-3.5" /></button></div></article>; })}</div>
      </main>

      {infoOpen && <div className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal-900/55 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => setInfoOpen(false)}><article className="w-full max-w-lg bg-paper-50" onClick={(event) => event.stopPropagation()}><div className="flex items-start justify-between border-b border-charcoal-700/10 px-6 py-5 sm:px-8"><div><p className="text-[10px] font-bold uppercase tracking-[0.3em] text-tobacco-500">Подсказка</p><h2 className="mt-1 font-serif text-3xl text-charcoal-900">Это наше приключение</h2></div><button onClick={() => setInfoOpen(false)} aria-label="Закрыть подсказку" className="flex h-9 w-9 items-center justify-center border border-charcoal-400/30 text-charcoal-500 hover:text-tobacco-500"><X className="h-4 w-4" /></button></div><div className="flex flex-col gap-4 px-6 py-6 text-sm leading-relaxed text-charcoal-600 sm:px-8 sm:py-8">{INFO_TEXT.map((paragraph) => <p key={paragraph.slice(0, 24)}>{paragraph}</p>)}</div><div className="border-t border-charcoal-700/10 px-6 py-5 sm:px-8"><button onClick={() => setInfoOpen(false)} className="w-full bg-charcoal-900 px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-paper-50 hover:bg-olive-600">Вернуться к приключениям</button></div></article></div>}

      {selected && <div className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal-900/55 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => setSelected(null)}><article className="w-full max-w-lg bg-paper-50" onClick={(event) => event.stopPropagation()}><div className="relative"><img src={selected.image} alt={selected.title} className="h-56 w-full object-cover sm:h-72" /><button onClick={() => setSelected(null)} aria-label="Закрыть" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center bg-paper-50/95 text-charcoal-700"><X className="h-4 w-4" /></button></div><div className="p-6 sm:p-8"><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-tobacco-500">Небольшой план на день</p><h2 className="mt-2 font-serif text-3xl leading-tight text-charcoal-900">{selected.title}</h2><p className="mt-4 text-sm leading-relaxed text-charcoal-600">{selected.detail}</p>{completionPhotos[selected.id] && <img src={completionPhotos[selected.id]} alt="Фотография приключения" className="mt-5 h-36 w-full object-cover" />}<label className="mt-5 flex cursor-pointer items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-olive-600 hover:text-tobacco-500"><ImagePlus className="h-4 w-4" />{completionPhotos[selected.id] ? 'Заменить фото приключения' : 'Добавить фото приключения'}<input type="file" accept="image/*" className="sr-only" onChange={(event) => { pick(event.target.files?.[0]).then((result) => { if (result) setCropSource(result); event.target.value = ''; }); }} /></label>{error && <p className="mt-3 flex items-center gap-2 border border-red-700/20 bg-red-50 px-3 py-2 text-xs text-red-700"><TriangleAlert className="h-4 w-4 shrink-0" />{error}</p>}<div className="mt-6 flex gap-3"><button onClick={() => onToggleCompleted(selected.id)} className="flex-1 bg-charcoal-900 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-paper-50 hover:bg-olive-600">{completedIds.includes(selected.id) ? 'Уже получилось' : 'Отметить выполненным'}</button><button onClick={() => onToggleFavorite(selected.id)} aria-label="Избранное" className={`flex w-12 items-center justify-center border ${favoriteIds.includes(selected.id) ? 'border-tobacco-500 text-tobacco-500' : 'border-charcoal-400/40 text-charcoal-500'}`}><Heart className="h-4 w-4" fill={favoriteIds.includes(selected.id) ? 'currentColor' : 'none'} /></button></div></div></article></div>}
      <ImageCropper open={Boolean(cropSource)} source={cropSource} aspectRatio={4 / 3} onCancel={() => setCropSource('')} onSave={(croppedImage) => { if (selected) onSaveCompletionPhoto(selected.id, croppedImage); setCropSource(''); }} />
    </>
  );
}
