import { BookOpen, Plus, Settings, X } from 'lucide-react';

export default function SettingsSheet({ open, onClose, onAddPet, onOpenDiary }: { open: boolean; onClose: () => void; onAddPet: () => void; onOpenDiary: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal-900/40 sm:items-start sm:justify-end sm:p-6" onClick={onClose}>
      <div className="w-full max-w-sm border-t border-charcoal-700/15 bg-paper-50 p-6 sm:border sm:border-charcoal-700/15" onClick={(event) => event.stopPropagation()}>
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2"><Settings className="h-4 w-4 text-tobacco-500" /><h2 className="font-serif text-2xl text-charcoal-900">Настройки журнала</h2></div>
          <button onClick={onClose} aria-label="Закрыть" className="text-charcoal-400 hover:text-charcoal-900"><X className="h-5 w-5" /></button>
        </div>
        <div className="flex flex-col border-y border-charcoal-700/10">
          <button onClick={onOpenDiary} className="flex items-center gap-3 border-b border-charcoal-700/10 py-4 text-left text-sm text-charcoal-700 hover:text-olive-600"><BookOpen className="h-4 w-4" />Открыть дневник Тумана</button>
          <button onClick={onAddPet} className="flex items-center gap-3 py-4 text-left text-sm text-charcoal-700 hover:text-olive-600"><Plus className="h-4 w-4" />Добавить собаку</button>
        </div>
      </div>
    </div>
  );
}
