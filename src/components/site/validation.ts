export type InquiryForm = { name: string; email: string; phone: string; category: string; piece: string; message: string };
export type InquiryErrors = Partial<Record<keyof InquiryForm, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiry(f: InquiryForm): InquiryErrors {
  const e: InquiryErrors = {};
  if (!f.name.trim()) e.name = "Escribe tu nombre completo.";
  else if (f.name.trim().length > 100) e.name = "Máximo 100 caracteres.";
  if (!f.email.trim()) e.email = "Escribe tu correo electrónico.";
  else if (!EMAIL.test(f.email.trim())) e.email = "El formato del correo no es válido.";
  if (f.phone.trim() && !/^[\d\s()+-]{7,20}$/.test(f.phone.trim())) e.phone = "Escribe un teléfono válido.";
  if (!f.category) e.category = "Selecciona una categoría.";
  if (!f.piece.trim()) e.piece = "Indica la pieza que deseas consultar.";
  else if (f.piece.length > 200) e.piece = "Máximo 200 caracteres.";
  if (!f.message.trim()) e.message = "Escribe tu mensaje.";
  else if (f.message.length > 1000) e.message = "Máximo 1000 caracteres.";
  return e;
}
