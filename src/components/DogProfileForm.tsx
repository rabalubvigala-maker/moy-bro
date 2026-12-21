import { useState } from 'react';
import { Camera, TriangleAlert } from 'lucide-react';
import ImageCropper from '@/components/ImageCropper';
import { useImagePicker } from '@/hooks/useImagePicker';

export interface DogProfileFormValues {
  name: string;
  breed: string;
  age: string;
  tagline: string;
  photo: string;
}

function readImage(file: File, onRead: (image: string) => void) {
  const reader = new FileReader();
  reader.onload = () => onRead(String(reader.result));
  reader.readAsDataURL(file);
}

export default function DogProfileForm({
  initialValues,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initialValues?: Partial<DogProfileFormValues>;
  submitLabel: string;
  onSubmit: (values: DogProfileFormValues) => void;
  onCancel?: () => void;
}) {
  const [photo, setPhoto] = useState(initialValues?.photo ?? '');
  const [cropSource, setCropSource] = useState('');
  const { error, pick } = useImagePicker();

  return (
    <>
      <form
        className="flex flex-col gap-5"
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          onSubmit({
            name: String(form.get('name') ?? '').trim(),
            breed: String(form.get('breed') ?? '').trim(),
            age: String(form.get('age') ?? '').trim(),
            tagline: String(form.get('tagline') ?? '').trim(),
            photo,
          });
        }}
      >
        <div>
          <label htmlFor="dog-name" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.24em] text-charcoal-500">Как его зовут?</label>
          <input id="dog-name" name="name" required autoFocus defaultValue={initialValues?.name} placeholder="Туман" className="w-full border border-charcoal-400/30 bg-white px-4 py-3 text-charcoal-900 outline-none placeholder:text-charcoal-400/60 focus:border-olive-600" />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="dog-breed" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.24em] text-charcoal-500">Порода · необязательно</label>
            <input id="dog-breed" name="breed" defaultValue={initialValues?.breed} placeholder="Сибирский хаски" className="w-full border border-charcoal-400/30 bg-white px-4 py-3 text-charcoal-900 outline-none placeholder:text-charcoal-400/60 focus:border-olive-600" />
          </div>
          <div>
            <label htmlFor="dog-age" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.24em] text-charcoal-500">Возраст · необязательно</label>
            <input id="dog-age" name="age" defaultValue={initialValues?.age} placeholder="4 года" className="w-full border border-charcoal-400/30 bg-white px-4 py-3 text-charcoal-900 outline-none placeholder:text-charcoal-400/60 focus:border-olive-600" />
          </div>
        </div>

        <div>
          <label htmlFor="dog-tagline" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.24em] text-charcoal-500">Одна фраза о нём · необязательно</label>
          <input id="dog-tagline" name="tagline" defaultValue={initialValues?.tagline} placeholder="Знает все тропинки в парке" className="w-full border border-charcoal-400/30 bg-white px-4 py-3 text-charcoal-900 outline-none placeholder:text-charcoal-400/60 focus:border-olive-600" />
        </div>

        <label className="group relative flex min-h-44 cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden border border-dashed border-charcoal-400/50 bg-paper-100 text-center transition-colors hover:border-olive-600">
          {photo ? <img src={photo} alt="Фотография собаки" className="absolute inset-0 h-full w-full object-cover" /> : <><Camera className="h-6 w-6 text-olive-600" /><span className="text-sm text-charcoal-600">Добавить фотографию</span><span className="text-xs text-charcoal-400">Необязательно</span></>}
          <input type="file" accept="image/*" className="sr-only" onChange={(event) => { pick(event.target.files?.[0]).then((result) => { if (result) setCropSource(result); event.target.value = ''; }); }} />
        </label>
        {error && <p className="flex items-center gap-2 border border-red-700/20 bg-red-50 px-3 py-2 text-xs text-red-700"><TriangleAlert className="h-4 w-4 shrink-0" />{error}</p>}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          {onCancel && <button type="button" onClick={onCancel} className="px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-charcoal-500 hover:text-charcoal-900">Отмена</button>}
          <button type="submit" className="bg-charcoal-900 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-paper-50 hover:bg-olive-600">{submitLabel}</button>
        </div>
      </form>
      <ImageCropper open={Boolean(cropSource)} source={cropSource} aspectRatio={4 / 3} onCancel={() => setCropSource('')} onSave={(croppedImage) => { setPhoto(croppedImage); setCropSource(''); }} />
    </>
  );
}
