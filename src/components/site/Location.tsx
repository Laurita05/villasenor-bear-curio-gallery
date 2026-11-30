import { business, directionsUrl, mapEmbedUrl } from "./data";
import { ContactForm } from "./ContactForm";

export function Location({ preset }: { preset: { piece: string; category: string; key: number } | null }) {
  return (
    <section id="contacto" className="section scroll-mt-20">
      <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="eyebrow">Contacto</p>
          <h2 className="section-title mt-4">Consulta una pieza</h2>
          <div className="rule my-8" />
          <ContactForm preset={preset} />
        </div>
        <aside className="space-y-8">
          <iframe title="Mapa de Villaseñor & Bear" src={mapEmbedUrl} loading="lazy" className="aspect-[4/3] w-full border border-border grayscale-[40%]" referrerPolicy="no-referrer-when-downgrade" />
          <dl className="space-y-5 text-sm">
            <div><dt className="eyebrow">Dirección</dt><dd className="mt-1 leading-relaxed">{business.address}</dd></div>
            <div><dt className="eyebrow">Teléfono</dt><dd className="mt-1"><a href={business.phoneHref} className="font-serif text-2xl text-primary">{business.phone}</a></dd></div>
            <div><dt className="eyebrow">Código Plus</dt><dd className="mt-1">{business.plusCode}</dd></div>
            <div><dt className="eyebrow">Servicios</dt><dd className="mt-1 leading-relaxed">Compras en línea, registros en la puerta y entrega a domicilio. Consulta por teléfono los detalles de cada servicio.</dd></div>
          </dl>
          <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">Cómo llegar</a>
        </aside>
      </div>
    </section>
  );
}
