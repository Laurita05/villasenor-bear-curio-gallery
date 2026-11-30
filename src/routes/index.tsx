import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Collections } from "@/components/site/Collections";
import { Catalog } from "@/components/site/Catalog";
import { Gallery } from "@/components/site/Gallery";
import { Location } from "@/components/site/Location";
import { Footer } from "@/components/site/Footer";
import { categoryName, type CategoryId, type Piece } from "@/components/site/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Villaseñor & Bear · Antigüedades y Galería de Arte en Guadalajara" },
      { name: "description", content: "Pinturas, mobiliario antiguo, esculturas y objetos decorativos en la colonia Ladrón de Guevara, Guadalajara." },
      { property: "og:title", content: "Villaseñor & Bear · Antigüedades y Galería de Arte" },
      { property: "og:description", content: "El arte de conservar historias. Galería de arte y antigüedades en Guadalajara." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [filter, setFilter] = useState<CategoryId | "todas">("todas");
  const [preset, setPreset] = useState<{ piece: string; category: string; key: number } | null>(null);

  const explore = (id: CategoryId) => {
    setFilter(id);
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };
  const request = (p: Piece) => {
    setPreset({ piece: p.name, category: categoryName(p.category), key: Date.now() });
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Collections onExplore={explore} />
        <Catalog filter={filter} onFilter={setFilter} onRequest={request} />
        <Gallery />
        <Location preset={preset} />
      </main>
      <Footer />
    </div>
  );
}
