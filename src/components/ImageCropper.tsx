import { useCallback, useEffect, useRef, useState } from 'react';
import { processImageFile } from '@/utils/image';
import { Check, Minus, Plus, X } from 'lucide-react';

interface Size {
  width: number;
  height: number;
}

interface Position {
  x: number;
  y: number;
}

function clampPosition(position: Position, frame: Size, natural: Size, baseScale: number, zoom: number): Position {
  const renderedWidth = natural.width * baseScale * zoom;
  const renderedHeight = natural.height * baseScale * zoom;
  const maxX = Math.max(0, (renderedWidth - frame.width) / 2);
  const maxY = Math.max(0, (renderedHeight - frame.height) / 2);
  return {
    x: Math.min(maxX, Math.max(-maxX, position.x)),
    y: Math.min(maxY, Math.max(-maxY, position.y)),
  };
}

export default function ImageCropper({
  open,
  source,
  aspectRatio,
  onCancel,
  onSave,
}: {
  open: boolean;
  source: string;
  aspectRatio: number;
  onCancel: () => void;
  onSave: (image: string) => void;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const dragRef = useRef<{ pointerId: number; startX: number; startY: number; position: Position } | null>(null);
  const [frame, setFrame] = useState<Size>({ width: 0, height: 0 });
  const [natural, setNatural] = useState<Size | null>(null);
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    if (!open) return;
    setNatural(null);
    setPosition({ x: 0, y: 0 });
    setZoom(1);
    setLoadError('');
  }, [open, source]);

  useEffect(() => {
    if (!open || !frameRef.current) return;
    const updateFrame = () => {
      if (!frameRef.current) return;
      const width = frameRef.current.clientWidth;
      setFrame({ width, height: width / aspectRatio });
    };
    updateFrame();
    const observer = new ResizeObserver(updateFrame);
    observer.observe(frameRef.current);
    return () => observer.disconnect();
  }, [open, aspectRatio]);

  const baseScale = natural && frame.width && frame.height
    ? Math.max(frame.width / natural.width, frame.height / natural.height)
    : 1;

  const updateZoom = (nextZoom: number) => {
    const safeZoom = Math.min(3, Math.max(1, nextZoom));
    setZoom(safeZoom);
    if (natural) setPosition((current) => clampPosition(current, frame, natural, baseScale, safeZoom));
  };

  const handleSave = useCallback(() => {
    if (!imageRef.current || !natural || !frame.width || !frame.height) return;
    try {
      const totalScale = baseScale * zoom;
      const cropWidth = frame.width / totalScale;
      const cropHeight = frame.height / totalScale;
      const sourceCenterX = natural.width / 2 - position.x / totalScale;
      const sourceCenterY = natural.height / 2 - position.y / totalScale;
      const sourceX = sourceCenterX - cropWidth / 2;
      const sourceY = sourceCenterY - cropHeight / 2;
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(frame.width));
      canvas.height = Math.max(1, Math.round(frame.height));
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Не удалось обработать фотографию.');
      context.drawImage(imageRef.current, sourceX, sourceY, cropWidth, cropHeight, 0, 0, canvas.width, canvas.height);
      onSave(canvas.toDataURL('image/jpeg', 0.9));
    } catch {
      setLoadError('Не удалось сохранить кадрированную фотографию. Попробуйте выбрать файл ещё раз.');
    }
  }, [baseScale, frame, natural, onSave, position, zoom]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-charcoal-900/70 backdrop-blur-sm sm:items-center sm:p-6">
      <section className="w-full max-w-xl bg-paper-50 p-5 sm:p-7" aria-label="Кадрирование фотографии">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div><p className="text-[10px] font-bold uppercase tracking-[0.28em] text-tobacco-500">Предпросмотр</p><h2 className="mt-1 font-serif text-3xl text-charcoal-900">Кадрировать фотографию</h2><p className="mt-2 text-sm text-charcoal-500">Перетащите изображение и выберите масштаб.</p></div>
          <button onClick={onCancel} aria-label="Отмена" className="flex h-9 w-9 shrink-0 items-center justify-center border border-charcoal-400/30 text-charcoal-500 hover:text-tobacco-500"><X className="h-4 w-4" /></button>
        </div>

        <div
          ref={frameRef}
          className="relative mx-auto w-full max-w-[560px] touch-none overflow-hidden bg-charcoal-900 select-none"
          style={{ aspectRatio }}
          onPointerDown={(event) => {
            if (!natural) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            dragRef.current = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, position };
          }}
          onPointerMove={(event) => {
            const drag = dragRef.current;
            if (!drag || drag.pointerId !== event.pointerId || !natural) return;
            setPosition(clampPosition({ x: drag.position.x + event.clientX - drag.startX, y: drag.position.y + event.clientY - drag.startY }, frame, natural, baseScale, zoom));
          }}
          onPointerUp={(event) => { if (dragRef.current?.pointerId === event.pointerId) dragRef.current = null; }}
          onPointerCancel={() => { dragRef.current = null; }}
        >
          <img
            ref={imageRef}
            src={source}
            alt="Предпросмотр кадрирования"
            draggable={false}
            onLoad={(event) => { setLoadError(''); setNatural({ width: event.currentTarget.naturalWidth, height: event.currentTarget.naturalHeight }); }}
            onError={() => setLoadError('Не удалось открыть фотографию. Попробуйте выбрать файл ещё раз.')}
            className="pointer-events-none absolute left-1/2 top-1/2 max-w-none"
            style={{ width: natural ? natural.width * baseScale * zoom : 'auto', height: natural ? natural.height * baseScale * zoom : 'auto', transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px))` }}
          />
          {!natural && !loadError && <span className="absolute inset-0 flex items-center justify-center text-sm text-paper-50">Загружаем фотографию…</span>}
          {loadError && <span className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-paper-50">{loadError}</span>}
        </div>

        <div className="mt-5 flex items-center gap-3"><Minus className="h-4 w-4 text-charcoal-400" /><input aria-label="Масштаб фотографии" type="range" min="1" max="3" step="0.01" value={zoom} onChange={(event) => updateZoom(Number(event.target.value))} className="h-1 flex-1 accent-olive-600" /><Plus className="h-4 w-4 text-charcoal-500" /></div>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"><button onClick={onCancel} className="px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-charcoal-500 hover:text-charcoal-900">Отмена</button><button onClick={handleSave} disabled={!natural} className="inline-flex items-center justify-center gap-2 bg-charcoal-900 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-paper-50 hover:bg-olive-600 disabled:cursor-not-allowed disabled:opacity-50"><Check className="h-4 w-4" />Сохранить</button></div>
      </section>
    </div>
  );
}
