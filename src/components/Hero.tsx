import { HERO_PHOTO } from '../data';

export default function Hero() {
  return (
    <section className="flex flex-col gap-8 sm:gap-10 pt-10 sm:pt-16 pb-2">
      <div className="flex flex-col gap-6 sm:gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="sm:max-w-2xl">
          <p className="text-[10px] font-sans font-bold uppercase tracking-[0.38em] text-tobacco-500 mb-6">
            Заметки о совместной жизни
          </p>
          <h1 className="font-serif text-[44px] leading-[1.04] sm:text-7xl text-charcoal-900">
            Моя маленькая
            <br />
            <em className="italic text-olive-600">вселенная</em>
          </h1>
        </div>
        <p className="text-[15px] leading-relaxed text-charcoal-500 max-w-sm sm:text-right sm:pb-2">
          Здесь живут воспоминания, наблюдения и важные моменты из жизни наших питомцев. Замечать,
          запоминать и возвращаться — день за днём.
        </p>
      </div>

      <figure className="relative">
        <img
          src={HERO_PHOTO}
          alt="Собака на берегу в сумерках"
          className="h-[340px] sm:h-[480px] w-full object-cover"
        />
        <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-charcoal-400">
          <span>Туман · вечер у воды</span>
          <span aria-hidden>— 01</span>
        </figcaption>
      </figure>
    </section>
  );
}
