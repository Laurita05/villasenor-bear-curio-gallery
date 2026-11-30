import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#colecciones", label: "Colecciones" },
  { href: "#galeria", label: "Galería" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-10">
        <a href="#inicio" className="min-w-0 leading-none">
          <span className="block font-serif text-2xl tracking-wide text-primary md:text-3xl">Villaseñor &amp; Bear</span>
          <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.35em] text-gold">Antigüedades · Galería de arte</span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="link-underline text-sm tracking-wide text-foreground/80 hover:text-primary">
              {l.label}
            </a>
          ))}
          <a href="#catalogo" className="btn-primary">Explorar colección</a>
        </nav>
        <button
          type="button"
          className="grid size-11 shrink-0 place-items-center border border-border text-primary lg:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-5 pb-6 lg:hidden" aria-label="Móvil">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-border py-4 font-serif text-xl text-primary">
              {l.label}
            </a>
          ))}
          <a href="#catalogo" onClick={() => setOpen(false)} className="btn-primary mt-6 w-full">Explorar colección</a>
        </nav>
      )}
    </header>
  );
}
