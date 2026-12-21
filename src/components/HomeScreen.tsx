import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { HUSKY_PHOTO } from '@/data';
import type { Moment, Pet } from '@/data';
import AddMomentModal, { type MomentFormValues } from '@/components/AddMomentModal';
import MomentModal from '@/components/MomentModal';
import SettingsSheet from '@/components/SettingsSheet';
import AppHeader from '@/components/AppHeader';

function formatDate(date: string) {
  return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(date));
}

export default function HomeScreen({
  pet,
  moments,
  onAddMoment,
  onUpdateMoment,
  onDeleteMoment,
  onOpenDiary,
  onAddPet,
}: {
  pet: Pet;
  moments: Moment[];
  onAddMoment: (values: MomentFormValues) => void;
  onUpdateMoment: (id: string, values: MomentFormValues) => void;
  onDeleteMoment: (id: string) => void;
  onOpenDiary: () => void;
  onAddPet: () => void;
}) {
  const [addOpen, setAddOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selectedMoment, setSelectedMoment] = useState<Moment | null>(null);
  const [editingMoment, setEditingMoment] = useState<Moment | null>(null);
  const [showAll, setShowAll] = useState(false);
  const visibleMoments = showAll ? moments : moments.slice(0, 3);

  return (
    <>
      <AppHeader section="home" onSettings={() => setSettingsOpen(true)} />
      <main className="flex flex-col gap-8 px-5 pb-10 pt-3 sm:gap-12 sm:px-8 sm:pt-6">
        <section className="relative overflow-hidden bg-charcoal-700">
          <img src={pet.photo || HUSKY_PHOTO} alt={pet.name} className="h-[390px] w-full object-cover sm:h-[500px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/35 via-transparent to-charcoal-900/75" />
          <div className="absolute left-5 top-5 rotate-[-5deg] font-serif italic text-paper-50 sm:left-8 sm:top-8">
            <p className="text-sm sm:text-base">{formatDate(new Date().toISOString())}</p>
            <span className="mt-1 block h-px w-24 bg-paper-50/70" />
          </div>
          <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8">
            <p className="max-w-xs font-serif text-lg italic leading-snug text-paper-50 sm:text-xl">{pet.tagline}</p>
            <button onClick={onOpenDiary} className="mt-4 border-b border-paper-50/70 pb-1 text-[10px] font-bold uppercase tracking-[0.22em] text-paper-50 hover:border-paper-50">Открыть дневник</button>
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between gap-3 border-b border-charcoal-700/15 pb-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-tobacco-500">Наш архив</p>
              <h2 className="mt-1 font-serif text-2xl text-charcoal-900 sm:text-3xl">Наша история</h2>
            </div>
            <button onClick={() => setShowAll((value) => !value)} className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.16em] text-charcoal-600 hover:text-olive-600">
              {showAll ? 'Свернуть' : 'Смотреть всё'} <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          {moments.length === 0 ? <div className="border border-dashed border-charcoal-400/50 bg-paper-100 px-5 py-8 text-center text-sm text-charcoal-500">Первая страница истории пока ждёт своего момента.</div> : <div className="grid grid-cols-3 gap-2 sm:gap-4">{visibleMoments.map((moment) => <button key={moment.id} onClick={() => setSelectedMoment(moment)} className="group text-left"><img src={moment.image} alt={moment.title} className="aspect-square w-full object-cover transition-opacity group-hover:opacity-75" /><span className="mt-2 block text-[11px] font-semibold leading-tight text-charcoal-700 sm:text-sm">{moment.title}</span><span className="mt-1 block text-[10px] text-charcoal-400">{moment.date}</span></button>)}</div>}
        </section>

        <button onClick={() => setAddOpen(true)} className="mx-auto inline-flex items-center gap-2 rounded-full bg-olive-600 px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-paper-50 transition-colors hover:bg-olive-500"><Plus className="h-4 w-4" />Добавить момент</button>
      </main>
      <AddMomentModal open={addOpen || Boolean(editingMoment)} moment={editingMoment} onClose={() => { setAddOpen(false); setEditingMoment(null); }} onAdd={(values) => { onAddMoment(values); setAddOpen(false); }} onUpdate={(id, values) => { onUpdateMoment(id, values); setEditingMoment(null); }} onDelete={(id) => { onDeleteMoment(id); setEditingMoment(null); setSelectedMoment(null); }} />
      <MomentModal moment={selectedMoment} onClose={() => setSelectedMoment(null)} onEdit={(moment) => { setSelectedMoment(null); setEditingMoment(moment); }} onDelete={(id) => { setSelectedMoment(null); onDeleteMoment(id); }} />
      <SettingsSheet open={settingsOpen} onClose={() => setSettingsOpen(false)} onOpenDiary={() => { setSettingsOpen(false); onOpenDiary(); }} onAddPet={() => { setSettingsOpen(false); onAddPet(); }} />
    </>
  );
}
