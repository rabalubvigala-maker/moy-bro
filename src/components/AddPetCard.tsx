import { Plus } from 'lucide-react';

export default function AddPetCard({ onAdd }: { onAdd: () => void }) {
  return (
    <button
      onClick={onAdd}
      className="group flex aspect-[4/5] w-full flex-col items-center justify-center gap-5 border border-dashed border-charcoal-400/40 bg-paper-100/60 p-8 text-center transition-colors duration-300 hover:border-tobacco-500/60 hover:bg-paper-100"
    >
      <span className="flex h-11 w-11 items-center justify-center border border-charcoal-400/40 text-charcoal-500 transition-colors duration-300 group-hover:border-tobacco-500 group-hover:text-tobacco-500">
        <Plus className="h-4 w-4" />
      </span>
      <span>
        <span className="block font-serif text-2xl text-charcoal-900">Добавить питомца</span>
        <span className="mt-2 block text-[13px] leading-relaxed text-charcoal-400 max-w-[28ch] mx-auto">
          У вас может быть несколько историй — каждая заслуживает своей главы
        </span>
      </span>
    </button>
  );
}
