import { categories, categoryName, pieces, type CategoryId, type Piece } from "./data";

type Props = { filter: CategoryId | "todas"; onFilter: (f: CategoryId | "todas") => void; onRequest: (p: Piece) => void };

export function Catalog({ filter, onFilter, onRequest }: Props) {
  const list = filter === "todas" ? pieces : pieces.filter((p) => p.category === filter);
  const options: { id: CategoryId | "todas"; label: string }[] = [{ id: "todas", label: "Todas" }, ...categories.map((c) => ({ id: c.id, label: c.name }))];
  return (
    <section id="catalogo" className="section scroll-mt-24">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="eyebrow">Catálogo digital</p>
          <h2 className="section-title mt-4">Piezas para consultar</h2>
          <p className="mt-4 text-sm text-muted-foreground">Imágenes ilustrativas: no representan necesariamente piezas disponibles en el establecimiento. Precio y disponibilidad bajo consulta.</p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
          {options.map((o) => (
            <button key={o.id} type="button" aria-pressed={filter === o.id} onClick={() => onFilter(o.id)}
              className={`border px-4 py-2 text-sm transition-colors ${filter === o.id ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground/80 hover:border-gold hover:text-primary"}`}>
              {o.label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 min-[440px]:grid-cols-2 lg:grid-cols-4">
        {list.map((p) => (
          <article key={p.id} className="group flex flex-col">
            <div className="overflow-hidden bg-muted">
              <img src={p.image} alt={p.name} width={1024} height={1280} loading="lazy" className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-gold">{categoryName(p.category)}</p>
            <h3 className="mt-1 flex-1 font-serif text-xl text-primary">{p.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">Consultar disponibilidad</p>
            <button type="button" onClick={() => onRequest(p)} className="btn-outline mt-4">Solicitar información</button>
          </article>
        ))}
      </div>
    </section>
  );
}
