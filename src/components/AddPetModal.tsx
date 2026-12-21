import { useEffect } from 'react';
import DogProfileForm, { type DogProfileFormValues } from '@/components/DogProfileForm';

export type AddPetFormValues = DogProfileFormValues;

export default function AddPetModal({ open, initialValues, onAdd, onClose }: { open: boolean; initialValues?: Partial<DogProfileFormValues>; onAdd: (values: DogProfileFormValues) => void; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const handler = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', handler); document.body.style.overflow = ''; };
  }, [open, onClose]);

  if (!open) return null;

  const editing = Boolean(initialValues);
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal-900/50 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}>
      <div className="max-h-[94vh] w-full max-w-lg overflow-y-auto bg-paper-50" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label={editing ? 'Изменить профиль' : 'Новая собака'}>
        <div className="border-b border-charcoal-700/10 px-6 pb-5 pt-6 sm:px-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.38em] text-tobacco-500">{editing ? 'Профиль собаки' : 'Новая глава'}</p>
          <h2 className="mt-1 font-serif text-3xl text-charcoal-900">{editing ? `Изменить ${initialValues?.name ?? 'профиль'}` : 'Добавить собаку'}</h2>
        </div>
        <div className="px-6 py-6 sm:px-8 sm:py-8"><DogProfileForm initialValues={initialValues} submitLabel={editing ? 'Сохранить изменения' : 'Добавить профиль'} onSubmit={onAdd} onCancel={onClose} /></div>
      </div>
    </div>
  );
}
