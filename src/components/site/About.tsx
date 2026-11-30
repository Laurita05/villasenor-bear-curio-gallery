import { images } from "./data";

export function About() {
  return (
    <section id="nosotros" className="section">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="grid grid-cols-5 gap-4">
          <img src={images.interior} alt="Interior con porcelana y obra enmarcada" width={1024} height={1280} loading="lazy" className="col-span-3 aspect-[4/5] w-full object-cover" />
          <img src={images.esculturas} alt="Esculturas en bronce" width={1024} height={1280} loading="lazy" className="col-span-2 mt-16 aspect-[4/5] w-full object-cover" />
        </div>
        <div>
          <p className="eyebrow">Nosotros</p>
          <h2 className="section-title mt-4">Cada pieza tiene una historia</h2>
          <div className="rule my-8" />
          <div className="space-y-5 leading-relaxed text-foreground/80">
            <p>Villaseñor &amp; Bear es una galería de arte y antigüedades en la colonia Ladrón de Guevara, en Guadalajara. Reúne pinturas, mobiliario antiguo, esculturas y objetos ornamentales en un mismo espacio.</p>
            <p>La colección se recorre como una casa: cada objeto convive con otros de distintas épocas y procedencias, invitando a mirar con calma y a descubrir el valor estético de lo que perdura.</p>
            <p>Somos un espacio amigable con la comunidad LGBTQ+, abierto a quien quiera conocer, consultar o encontrar una pieza especial.</p>
          </div>
          <ul className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6 text-sm">
            <li><span className="block font-serif text-xl text-primary">Compras</span>en línea</li>
            <li><span className="block font-serif text-xl text-primary">Registros</span>en la puerta</li>
            <li><span className="block font-serif text-xl text-primary">Entrega</span>a domicilio</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
