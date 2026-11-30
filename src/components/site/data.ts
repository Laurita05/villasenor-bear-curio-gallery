import hero from "@/assets/hero-galeria.jpg";
import interior from "@/assets/interior.jpg";
import pinturas from "@/assets/pinturas.jpg";
import mobiliario from "@/assets/mobiliario.jpg";
import esculturas from "@/assets/esculturas.jpg";
import decorativos from "@/assets/decorativos.jpg";
import paisaje from "@/assets/pintura-paisaje.jpg";
import espejo from "@/assets/espejo.jpg";
import retratoHombreAsset from "@/assets/retrato-hombre.jpg.asset.json";
import interiorGaleriaAsset from "@/assets/interior-galeria.jpg.asset.json";
import objetosDecorativosAsset from "@/assets/objetos-decorativos.jpg.asset.json";
import retratosYEsculturasAsset from "@/assets/retratos-y-esculturas.jpg.asset.json";

const retratoHombre = retratoHombreAsset.url;
const interiorGaleria = interiorGaleriaAsset.url;
const objetosDecorativos = objetosDecorativosAsset.url;
const retratosYEsculturas = retratosYEsculturasAsset.url;

export const business = {
  name: "Villaseñor & Bear",
  fullName: "Villaseñor & Bear Antigüedades y Galería de Arte",
  address: "Calle Bernardo de Balbuena 331, col. Ladrón de Guevara, C.P. 44200, Guadalajara, Jalisco, México",
  phone: "33 1446 0217",
  phoneHref: "tel:+523314460217",
  plusCode: "MJJG+QV Guadalajara, Jalisco",
};

const mapQuery = encodeURIComponent(
  "Bernardo de Balbuena 331, Ladrón de Guevara, 44200 Guadalajara, Jalisco, México",
);
export const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

export const images = { hero, interior, pinturas, mobiliario, esculturas, decorativos, paisaje, espejo, retratoHombre, interiorGaleria, objetosDecorativos, retratosYEsculturas };

export type CategoryId = "pinturas" | "mobiliario" | "esculturas" | "decorativos";

export const categories: { id: CategoryId; name: string; description: string; image: string }[] = [
  { id: "pinturas", name: "Pinturas y arte", description: "Óleos, cuadros y obra enmarcada que dialogan con distintas épocas y estilos.", image: pinturas },
  { id: "mobiliario", name: "Mobiliario antiguo", description: "Piezas de madera labrada, cómodas, sillones y consolas con carácter propio.", image: mobiliario },
  { id: "esculturas", name: "Esculturas y figuras", description: "Bustos, figuras y volúmenes que aportan presencia a cualquier espacio.", image: esculturas },
  { id: "decorativos", name: "Objetos decorativos", description: "Espejos, candelabros, porcelana y ornamentos para completar una atmósfera.", image: objetosDecorativos },
];

export const categoryName = (id: CategoryId) => categories.find((c) => c.id === id)?.name ?? "";

export type Piece = { id: string; name: string; category: CategoryId; image: string };

export const pieces: Piece[] = [
  { id: "p1", name: "Naturaleza muerta con marco dorado", category: "pinturas", image: pinturas },
  { id: "p2", name: "Paisaje al óleo enmarcado", category: "pinturas", image: paisaje },
  { id: "p3", name: "Sillón de madera tallada con rejilla", category: "mobiliario", image: mobiliario },
  { id: "p4", name: "Cómoda de madera con herrajes", category: "mobiliario", image: interior },
  { id: "p5", name: "Busto clásico en bronce", category: "esculturas", image: esculturas },
  { id: "p6", name: "Figura escultórica decorativa", category: "esculturas", image: hero },
  { id: "p7", name: "Espejo y consola de estilo ornamental", category: "decorativos", image: objetosDecorativos },
  { id: "p8", name: "Candelabros y jarrón de porcelana", category: "decorativos", image: interiorGaleria },
];

export const galleryImages = [
  { src: hero, alt: "Salón con pinturas, mobiliario y esculturas", w: 1920, h: 1088 },
  { src: pinturas, alt: "Pintura de naturaleza muerta en marco dorado", w: 1024, h: 1280 },
  { src: esculturas, alt: "Busto y figuras en bronce", w: 1024, h: 1280 },
  { src: interior, alt: "Rincón con cómoda labrada y porcelana", w: 1024, h: 1280 },
  { src: espejo, alt: "Espejo dorado sobre consola ornamental", w: 1024, h: 1280 },
  { src: mobiliario, alt: "Sillón y cómoda de madera tallada", w: 1024, h: 1280 },
  { src: decorativos, alt: "Candelabros, jarrón y espejo", w: 1024, h: 1280 },
  { src: paisaje, alt: "Paisaje al óleo sobre cómoda", w: 1024, h: 1280 },
  { src: retratosYEsculturas, alt: "Retratos decimonónicos en marco dorado y esculturas sobre aparador", w: 1536, h: 2048 },
  { src: retratoHombre, alt: "Retrato circular de un hombre con casaca militar", w: 1530, h: 1912 },
];
