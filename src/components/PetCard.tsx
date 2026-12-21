import { ArrowUpRight, Pencil } from 'lucide-react';
import type { Pet } from '../data';

export default function PetCard({ pet, onOpen, onEdit }: { pet: Pet; onOpen: () => void; onEdit: () => void }) {
  return (
    <article className="group flex flex-col">
      <button onClick={onOpen} className="relative block w-full text-left focus:outline-none">
        <img
          src={pet.photo}
          alt={pet.name}
          className="w-full aspect-[4/5] object-cover transition-opacity duration-300 group-hover:opacity-90"
        />
        <span className="absolute top-4 left-4 bg-paper-50/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-charcoal-600">
          {pet.species}
        </span>
        <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-paper-50/95 text-charcoal-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </button>

      <div className="pt-5 flex flex-col gap-2">
        <p className="font-serif italic text-[13px] leading-snug text-tobacco-500">{pet.tagline}</p>
        <h3 className="font-serif text-3xl font-medium text-charcoal-900 leading-tight">{pet.name}</h3>
        <p className="text-[13px] text-charcoal-400">
          {pet.breed} · {pet.age}
        </p>
        <div className="mt-3 pt-3 border-t border-charcoal-700/10 flex items-center justify-between gap-4">
          <button
            onClick={onOpen}
            className="text-[11px] font-bold uppercase tracking-[0.2em] text-charcoal-900 transition-colors hover:text-olive-600"
          >
            Открыть дневник
          </button>
          <button
            onClick={onEdit}
            title="Изменить фото"
            aria-label="Изменить фото"
            className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-charcoal-400 transition-colors hover:text-tobacco-500"
          >
            <Pencil className="h-3 w-3" />
            Фото
          </button>
        </div>
      </div>
    </article>
  );
}
