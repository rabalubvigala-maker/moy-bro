import { useState } from 'react';
import { Car, CircleOff, Eye, Moon, Pencil, Plus, TriangleAlert, Trash2, X } from 'lucide-react';
import { HUSKY_PHOTO } from '@/data';
import type { Observation, Pet } from '@/data';
import AppHeader from '@/components/AppHeader';
import ImageCropper from '@/components/ImageCropper';
import { useImagePicker } from '@/hooks/useImagePicker';

const ICONS = [Eye, Car, CircleOff, Moon];

export default function ObserveScreen({ pet, observations, onSave, onDelete, onBack }: { pet: Pet; observations: Observation[]; onSave: (observation: Observation) => void; onDelete: (id: string) => void; onBack: () => void }) {
  const [editing, setEditing] = useState<Observation | null | undefined>(undefined);

  return (
    <>
      <AppHeader section="observe" onBack={onBack} />
      <main className="flex flex-col gap-6 px-5 pb-10 pt-3 sm:gap-8 sm:px-8 sm:pt-6">
        <section className="relative overflow-hidden bg-charcoal-700"><img src={pet.photo || HUSKY_PHOTO} alt={pet.name} className="h-64 w-full object-cover sm:h-80" /><div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/75 via-transparent to-transparent" /><div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7"><p className="font-serif text-4xl italic text-paper-50">{pet.name}</p><p className="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-paper-50/75">Смотреть внимательнее</p></div></section>
        <section className="border border-charcoal-700/15 bg-paper-100/65 p-5 sm:p-7"><div className="mb-4 flex items-end justify-between border-b border-charcoal-700/15 pb-3"><h2 className="font-serif text-2xl text-charcoal-900 sm:text-3xl">Особенности {pet.name}</h2><span className="text-[10px] uppercase tracking-[0.16em] text-charcoal-400">{observations.length} заметок</span></div><div className="divide-y divide-charcoal-700/10">{observations.length === 0 ? <p className="py-8 text-center text-sm text-charcoal-500">Пока нет наблюдений. Первая особенность обычно находится случайно.</p> : observations.map((observation, index) => { const Icon = ICONS[index % ICONS.length]; return <article key={observation.id} className="flex items-start gap-4 py-4 first:pt-2"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-charcoal-400/35 text-charcoal-700"><Icon className="h-5 w-5" strokeWidth={1.5} /></span><div className="min-w-0 flex-1"><p className="text-sm leading-relaxed text-charcoal-700">{observation.text}</p>{observation.comment && <p className="mt-1 text-xs italic text-charcoal-400">{observation.comment}</p>}{observation.image && <img src={observation.image} alt="" className="mt-3 h-24 w-32 object-cover" />}</div><div className="flex shrink-0 gap-2"><button onClick={() => setEditing(observation)} aria-label="Изменить наблюдение" className="text-charcoal-400 hover:text-olive-600"><Pencil className="h-4 w-4" /></button><button onClick={() => onDelete(observation.id)} aria-label="Удалить наблюдение" className="text-charcoal-400 hover:text-tobacco-500"><Trash2 className="h-4 w-4" /></button></div></article>; })}</div><button onClick={() => setEditing(null)} className="mt-5 inline-flex items-center gap-2 rounded-full bg-olive-600 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-paper-50 hover:bg-olive-500"><Plus className="h-4 w-4" />Добавить наблюдение</button></section>
      </main>
      {editing !== undefined && <ObservationModal observation={editing} onClose={() => setEditing(undefined)} onSave={(observation) => { onSave(observation); setEditing(undefined); }} />}
    </>
  );
}

function ObservationModal({ observation, onClose, onSave }: { observation: Observation | null; onClose: () => void; onSave: (observation: Observation) => void }) {
  const [image, setImage] = useState(observation?.image ?? '');
  const [cropSource, setCropSource] = useState('');
  const { error, pick } = useImagePicker();
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal-900/55 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}><div className="w-full max-w-lg bg-paper-50" onClick={(event) => event.stopPropagation()}><div className="flex items-start justify-between border-b border-charcoal-700/10 p-6"><div><p className="text-[10px] font-bold uppercase tracking-[0.25em] text-tobacco-500">Личная заметка</p><h2 className="mt-1 font-serif text-3xl text-charcoal-900">{observation ? 'Изменить наблюдение' : 'Новое наблюдение'}</h2></div><button onClick={onClose} aria-label="Закрыть" className="text-charcoal-400"><X className="h-5 w-5" /></button></div><form className="flex flex-col gap-5 p-6" onSubmit={(event) => { event.preventDefault(); const form = new FormData(event.currentTarget); onSave({ id: observation?.id ?? `observation-${Date.now()}`, text: String(form.get('text') ?? '').trim(), comment: String(form.get('comment') ?? '').trim(), image }); }}><div><label htmlFor="observation-text" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.22em] text-charcoal-500">Что вы заметили</label><textarea id="observation-text" name="text" required defaultValue={observation?.text} rows={3} placeholder="Сам выбирает маршрут на прогулке" className="w-full resize-none border border-charcoal-400/30 bg-white px-4 py-3 text-sm text-charcoal-900 outline-none placeholder:text-charcoal-400/60 focus:border-olive-600" /></div><div><label htmlFor="observation-comment" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.22em] text-charcoal-500">Комментарий · необязательно</label><input id="observation-comment" name="comment" defaultValue={observation?.comment} placeholder="Когда это проявилось" className="w-full border border-charcoal-400/30 bg-white px-4 py-3 text-sm text-charcoal-900 outline-none placeholder:text-charcoal-400/60 focus:border-olive-600" /></div><label className="flex cursor-pointer items-center gap-2 text-sm text-charcoal-600"><Plus className="h-4 w-4 text-olive-600" />{image ? 'Заменить фотографию' : 'Прикрепить фото'}<input type="file" accept="image/*" className="sr-only" onChange={(event) => { pick(event.target.files?.[0]).then((result) => { if (result) setCropSource(result); event.target.value = ''; }); }} /></label>{image && <img src={image} alt="Предпросмотр наблюдения" className="h-24 w-32 object-cover" />}{error && <p className="flex items-center gap-2 border border-red-700/20 bg-red-50 px-3 py-2 text-xs text-red-700"><TriangleAlert className="h-4 w-4 shrink-0" />{error}</p>}<button type="submit" className="bg-charcoal-900 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-paper-50 hover:bg-olive-600">Сохранить наблюдение</button></form></div></div>
      <ImageCropper open={Boolean(cropSource)} source={cropSource} aspectRatio={4 / 3} onCancel={() => setCropSource('')} onSave={(croppedImage) => { setImage(croppedImage); setCropSource(''); }} />
    </>
  );
}
