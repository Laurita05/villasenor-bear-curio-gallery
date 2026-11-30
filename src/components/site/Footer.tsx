import { business } from "./data";
import cucei from "@/assets/escudo-cucei.svg.asset.json";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 md:px-10">
        <div>
          <p className="font-serif text-3xl">Villaseñor &amp; Bear</p>
          <p className="mt-1 text-xs uppercase tracking-[0.3em] text-gold-light">Antigüedades y Galería de Arte</p>
          <p className="mt-6 text-sm opacity-80">{business.address}</p>
          <a href={business.phoneHref} className="mt-2 inline-block text-sm text-gold-light">Tel. {business.phone}</a>
        </div>
        <div className="border-t border-gold/40 pt-8 text-sm md:border-l md:border-t-0 md:pl-10 md:pt-0">
          <div className="flex items-center gap-4"><img src={cucei.url} alt="Escudo de CUCEI, Universidad de Guadalajara" width={64} height={64} loading="lazy" className="size-16 shrink-0 rounded-sm bg-ivory object-contain p-1.5" /><p className="eyebrow text-gold-light">Proyecto académico</p></div>
          <dl className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 opacity-90">
            <dt className="opacity-70">Alumna</dt><dd>Laura Alejandra Santana Martínez</dd>
            <dt className="opacity-70">Materia</dt><dd>Desarrollo de aplicaciones web con IA</dd>
            <dt className="opacity-70">Profesor</dt><dd>Zeus Emanuel Gutiérrez Cobian</dd>
            <dt className="opacity-70">Calendario</dt><dd>2026B</dd>
            <dt className="opacity-70">Institución</dt><dd>Centro Universitario de Ciencias Exactas e Ingenierías (CUCEI), Universidad de Guadalajara</dd>
            <dt className="opacity-70">Fecha</dt><dd>Noviembre de 2026</dd>
          </dl>
        </div>
      </div>
      <p className="border-t border-gold/30 py-5 text-center text-xs opacity-60">© 2026 {business.fullName} · Imágenes ilustrativas</p>
    </footer>
  );
}
