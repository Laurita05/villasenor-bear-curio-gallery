import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryImages } from "./data";

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const n = galleryImages.length;
  const current = index === null ? undefined : galleryImages[index];

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((i) => (i === null ? i : (i + 1) % n));
      if (e.key === "ArrowLeft") setIndex((i) => (i === null ? i : (i - 1 + n) % n));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [index, n]);

  return (
    <section id="galeria" className="border-y border-border bg-card">
      <div className="section">
        <p className="eyebrow">Galería</p>
        <h2 className="section-title mt-4">Un recorrido visual</h2>
        <p className="mt-4 text-sm text-muted-foreground">Fotografías ilustrativas. Selecciona una imagen para ampliarla.</p>
        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {galleryImages.map((img, i) => (
            <button key={img.alt} type="button" onClick={() => setIndex(i)} className="group mb-5 block w-full overflow-hidden break-inside-avoid" aria-label={`Ampliar: ${img.alt}`}>
              <img src={img.src} alt={img.alt} width={img.w} height={img.h} loading="lazy" className="w-full transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-90" />
            </button>
          ))}
        </div>
      </div>
      {current && index !== null && (
        <div role="dialog" aria-modal="true" aria-label={current.alt} className="fade-in fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-4" onClick={() => setIndex(null)}>
          <img src={current.src} alt={current.alt} className="max-h-[85vh] max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          <p className="absolute bottom-5 left-0 right-0 text-center text-sm text-ivory/80">{current.alt} · {index + 1}/{n}</p>
          <button type="button" aria-label="Cerrar" onClick={() => setIndex(null)} className="absolute right-4 top-4 grid size-11 place-items-center text-ivory"><X /></button>
          <button type="button" aria-label="Anterior" onClick={(e) => { e.stopPropagation(); setIndex((index - 1 + n) % n); }} className="absolute left-2 grid size-11 place-items-center text-ivory"><ChevronLeft /></button>
          <button type="button" aria-label="Siguiente" onClick={(e) => { e.stopPropagation(); setIndex((index + 1) % n); }} className="absolute right-2 grid size-11 place-items-center text-ivory"><ChevronRight /></button>
        </div>
      )}
    </section>
  );
}
