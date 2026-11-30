import { categories, type CategoryId } from "./data";

export function Collections({ onExplore }: { onExplore: (id: CategoryId) => void }) {
  return (
    <section id="colecciones" className="border-y border-border bg-card">
      <div className="section">
        <div className="max-w-2xl">
          <p className="eyebrow">Colecciones</p>
          <h2 className="section-title mt-4">Cuatro maneras de recorrer la galería</h2>
        </div>
        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <article key={c.id} className="group flex flex-col">
              <div className="overflow-hidden">
                <img src={c.image} alt={c.name} width={1024} height={1280} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-5 font-serif text-sm text-gold">0{i + 1}</p>
              <h3 className="mt-1 font-serif text-2xl text-primary">{c.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/75">{c.description}</p>
              <button type="button" onClick={() => onExplore(c.id)} className="link-underline mt-4 self-start text-sm uppercase tracking-[0.2em] text-primary">
                Explorar →
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
