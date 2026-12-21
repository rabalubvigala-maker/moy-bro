export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-paper-50/95 backdrop-blur-sm border-b border-charcoal-700/10">
      <div className="max-w-5xl mx-auto px-5 sm:px-10 h-14 sm:h-16 flex items-center justify-between gap-4">
        <p className="font-serif italic text-xl text-charcoal-900 leading-none pt-0.5">Мой бро</p>
        <p className="text-[10px] font-sans font-bold uppercase tracking-[0.38em] text-charcoal-400">
          Личный журнал
        </p>
      </div>
    </header>
  );
}
