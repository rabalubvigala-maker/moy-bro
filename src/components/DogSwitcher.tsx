import { ChevronDown, Dog, Pencil, Plus } from 'lucide-react';
import type { DogProfile } from '@/data';

export default function DogSwitcher({ dogs, selectedDogId, onSelect, onAdd, onEdit }: { dogs: DogProfile[]; selectedDogId: string; onSelect: (id: string) => void; onAdd: () => void; onEdit: () => void }) {
  const selectedDog = dogs.find((dog) => dog.id === selectedDogId) ?? dogs[0];
  if (!selectedDog) return null;

  return (
    <div className="mx-5 flex items-center justify-between gap-3 border-y border-charcoal-700/10 py-2.5 sm:mx-8">
      <div className="relative min-w-0 flex-1">
        <Dog className="pointer-events-none absolute left-2 top-2.5 h-4 w-4 text-olive-600" />
        <select value={selectedDog.id} onChange={(event) => onSelect(event.target.value)} aria-label="Выбрать собаку" className="w-full appearance-none bg-transparent py-1.5 pl-8 pr-7 text-sm font-semibold text-charcoal-800 outline-none">
          {dogs.map((dog) => <option key={dog.id} value={dog.id}>{dog.name}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-1 top-2.5 h-4 w-4 text-charcoal-400" />
      </div>
      <button onClick={onEdit} aria-label={`Изменить профиль ${selectedDog.name}`} className="flex h-8 w-8 shrink-0 items-center justify-center text-charcoal-400 hover:text-olive-600"><Pencil className="h-3.5 w-3.5" /></button>
      <button onClick={onAdd} aria-label="Добавить собаку" className="flex h-8 w-8 shrink-0 items-center justify-center border border-charcoal-400/40 text-charcoal-600 hover:border-olive-600 hover:text-olive-600"><Plus className="h-4 w-4" /></button>
    </div>
  );
}
