import { Dog } from 'lucide-react';
import DogProfileForm, { type DogProfileFormValues } from '@/components/DogProfileForm';

export default function OnboardingScreen({ onCreate }: { onCreate: (values: DogProfileFormValues) => void }) {
  return (
    <main className="flex min-h-screen flex-col justify-center px-5 py-10 sm:mx-auto sm:max-w-lg sm:px-8">
      <div className="mb-10 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center border border-olive-600 text-olive-600"><Dog className="h-6 w-6" strokeWidth={1.5} /></span>
        <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.34em] text-tobacco-500">Мой бро</p>
        <h1 className="mt-3 font-serif text-5xl leading-none text-charcoal-900">Большая история<br /><em className="italic text-olive-600">дружбы</em></h1>
        <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-charcoal-500">Создайте профиль своего пса — и будем собирать вашу историю по одному хорошему моменту.</p>
      </div>
      <section className="border border-charcoal-700/15 bg-paper-100/70 p-6 sm:p-8">
        <div className="mb-6 border-b border-charcoal-700/15 pb-4"><p className="text-[10px] font-bold uppercase tracking-[0.24em] text-tobacco-500">Начнём с простого</p><h2 className="mt-1 font-serif text-2xl text-charcoal-900">Расскажите о своём бро</h2></div>
        <DogProfileForm submitLabel="Создать профиль" onSubmit={onCreate} />
      </section>
    </main>
  );
}
