import { useEffect, useState } from 'react';
import { CalendarDays, ImagePlus, Trash2, TriangleAlert, X } from 'lucide-react';
import type { Moment } from '@/data';
import ImageCropper from '@/components/ImageCropper';
import { useImagePicker } from '@/hooks/useImagePicker';

export interface MomentFormValues {
  date: string;
  title: string;
  description: string;
  image: string;
}

const FALLBACK_IMAGE = 'https://images.pexels.com/photos/247522/pexels-photo-247522.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const MONTHS_GENITIVE = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

function toInputDate(value: string | undefined, fallback: string): string {
  if (!value) return fallback;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const match = value.match(/^(\d+)\s+([а-яё]+)\s+(\d{4})$/);
  if (match) {
    const monthIndex = MONTHS_GENITIVE.indexOf(match[2]);
    if (monthIndex >= 0) return `${match[3]}-${String(monthIndex + 1).padStart(2, '0')}-${String(Number(match[1])).padStart(2, '0')}`;
  }
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed.toISOString().slice(0, 10);
}

export default function AddMomentModal({
  open,
  moment,
  onAdd,
  onUpdate,
  onDelete,
  onClose,
}: {
  open: boolean;
  moment: Moment | null;
  onAdd: (values: MomentFormValues) => void;
  onUpdate: (id: string, values: MomentFormValues) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}) {
  const [image, setImage] = useState('');
  const [cropSource, setCropSource] = useState('');
  const { error, pick } = useImagePicker();

  const editing = Boolean(moment);

  useEffect(() => {
    if (!open) return;
    setImage(moment?.image ?? '');
    setCropSource('');
  }, [open, moment]);

  if (!open) return null;

  const today = new Date().toISOString().slice(0, 10);

  const closeForm = () => {
    setImage('');
    setCropSource('');
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal-900/55 backdrop-blur-sm sm:items-center sm:p-6" onClick={closeForm}>
        <div className="max-h-[94vh] w-full max-w-lg overflow-y-auto bg-paper-50" onClick={(event) => event.stopPropagation()}>
          <div className="flex items-start justify-between border-b border-charcoal-700/10 px-6 py-5 sm:px-8">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-tobacco-500">{editing ? 'Страница истории' : 'Новая страница'}</p>
              <h2 className="mt-1 font-serif text-3xl text-charcoal-900">{editing ? 'Редактировать момент' : 'Добавить момент'}</h2>
            </div>
            <div className="flex items-center gap-2">
              {editing && moment && (
                <button
                  onClick={() => {
                    if (window.confirm('Удалить этот момент? Восстановить его будет нельзя.')) onDelete(moment.id);
                  }}
                  aria-label="Удалить момент"
                  className="flex h-9 w-9 items-center justify-center border border-charcoal-400/30 text-charcoal-500 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
              <button onClick={closeForm} aria-label="Закрыть" className="flex h-9 w-9 items-center justify-center border border-charcoal-400/30 text-charcoal-500 hover:text-tobacco-500"><X className="h-4 w-4" /></button>
            </div>
          </div>
          <form
            key={moment?.id ?? 'new'}
            className="flex flex-col gap-5 px-6 py-6 sm:px-8 sm:py-8"
            onSubmit={(event) => {
              event.preventDefault();
              const form = new FormData(event.currentTarget);
              const values: MomentFormValues = {
                date: String(form.get('date') || today),
                title: String(form.get('title') || '').trim(),
                description: String(form.get('description') || '').trim(),
                image: image || FALLBACK_IMAGE,
              };
              if (moment) onUpdate(moment.id, values);
              else onAdd(values);
              setImage('');
              setCropSource('');
            }}
          >
            <label className="group relative flex min-h-44 cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden border border-dashed border-charcoal-400/50 bg-paper-100 text-center transition-colors hover:border-olive-500">
              {image ? <img src={image} alt="Предпросмотр момента" className="absolute inset-0 h-full w-full object-cover" /> : <><ImagePlus className="h-6 w-6 text-olive-600" /><span className="text-sm text-charcoal-600">Выбрать фотографию</span><span className="text-xs text-charcoal-400">Можно добавить позже</span></>}
              <input type="file" accept="image/*" className="sr-only" onChange={(event) => { pick(event.target.files?.[0]).then((result) => { if (result) setCropSource(result); event.target.value = ''; }); }} />
            </label>
            {error && <p className="flex items-center gap-2 border border-red-700/20 bg-red-50 px-3 py-2 text-xs text-red-700"><TriangleAlert className="h-4 w-4 shrink-0" />{error}</p>}
            <div><label htmlFor="moment-date" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.22em] text-charcoal-500">Дата</label><div className="relative"><CalendarDays className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-charcoal-400" /><input id="moment-date" name="date" type="date" defaultValue={toInputDate(moment?.date, today)} className="w-full rounded-none border border-charcoal-400/30 bg-white px-10 py-3 text-sm text-charcoal-900 outline-none focus:border-olive-600" /></div></div>
            <div><label htmlFor="moment-title" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.22em] text-charcoal-500">Название</label><input id="moment-title" name="title" required defaultValue={moment?.title} placeholder="Например, прогулка после дождя" className="w-full rounded-none border border-charcoal-400/30 bg-white px-4 py-3 text-sm text-charcoal-900 outline-none placeholder:text-charcoal-400/60 focus:border-olive-600" /></div>
            <div><label htmlFor="moment-description" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.22em] text-charcoal-500">Немного об этом</label><textarea id="moment-description" name="description" rows={3} defaultValue={moment?.description} placeholder="Что хочется запомнить?" className="w-full resize-none rounded-none border border-charcoal-400/30 bg-white px-4 py-3 text-sm text-charcoal-900 outline-none placeholder:text-charcoal-400/60 focus:border-olive-600" /></div>
            <button type="submit" className="bg-charcoal-900 px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-paper-50 hover:bg-olive-600">{editing ? 'Сохранить изменения' : 'Сохранить момент'}</button>
          </form>
        </div>
      </div>
      <ImageCropper open={Boolean(cropSource)} source={cropSource} aspectRatio={1} onCancel={() => setCropSource('')} onSave={(croppedImage) => { setImage(croppedImage); setCropSource(''); }} />
    </>
  );
}
