import { images } from "./data";

export function Hero() {
  return (
    <section id="inicio" className="mx-auto max-w-7xl px-5 pt-8 md:px-10 md:pt-12">
      <div className="relative overflow-hidden">
        <img src={images.hero} alt="Interior de una galería con pinturas, mobiliario antiguo y esculturas" width={1920} height={1088} fetchPriority="high" className="h-[70vh] min-h-[460px] w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-14">
          <p className="eyebrow text-gold-light">Villaseñor &amp; Bear · Guadalajara</p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] text-ivory md:text-7xl">El arte de conservar historias</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/85 md:text-lg">
            Un espacio dedicado al arte, las antigüedades y los objetos con valor estético: piezas que se eligen por su carácter y se conservan por lo que cuentan.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#colecciones" className="btn-gold">Descubrir colecciones</a>
            <a href="#nosotros" className="btn-ghost-light">Conócenos</a>
          </div>
        </div>
      </div>
    </section>
  );
}
