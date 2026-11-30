import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { business, categories } from "./data";
import { validateInquiry, type InquiryErrors, type InquiryForm } from "./validation";

const empty: InquiryForm = { name: "", email: "", phone: "", category: "", piece: "", message: "" };

export function ContactForm({ preset }: { preset: { piece: string; category: string; key: number } | null }) {
  const [form, setForm] = useState<InquiryForm>(empty);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!preset) return;
    setDone(false);
    setForm((f) => ({ ...f, piece: preset.piece, category: preset.category }));
    setErrors({});
    nameRef.current?.focus({ preventScroll: true });
  }, [preset]);

  const set = (k: keyof InquiryForm, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => { const n = { ...e }; delete n[k]; return n; });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateInquiry(form);
    setErrors(errs);
    if (Object.keys(errs).length === 0) setDone(true);
  };

  const reset = () => { setForm(empty); setErrors({}); setDone(false); setCopied(false); };

  const summary = `Hola, me interesa: ${form.piece} (${form.category}). ${form.message} — ${form.name}, ${form.email}${form.phone ? `, ${form.phone}` : ""}`;

  if (done) {
    return (
      <div className="fade-in border border-gold/60 bg-card p-8" role="status">
        <CheckCircle2 className="size-8 text-gold" />
        <h3 className="mt-4 font-serif text-3xl text-primary">Tu consulta está lista</h3>
        <p className="mt-3 leading-relaxed text-foreground/80">
          Los datos son correctos. Este sitio aún no envía mensajes automáticamente al establecimiento, así que tu consulta <strong>no se ha enviado</strong>. Para continuar, llama al <strong>{business.phone}</strong> y menciona la pieza; puedes copiar el resumen para tenerlo a mano.
        </p>
        <blockquote className="mt-5 border-l-2 border-gold pl-4 text-sm text-foreground/70">{summary}</blockquote>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={business.phoneHref} className="btn-primary">Llamar al {business.phone}</a>
          <button type="button" className="btn-outline" onClick={() => { void navigator.clipboard?.writeText(summary).then(() => setCopied(true)); }}>
            {copied ? "Resumen copiado" : "Copiar resumen"}
          </button>
          <button type="button" className="btn-outline" onClick={reset}>Nueva consulta</button>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <Field label="Nombre completo *" error={errors.name}>
        <input ref={nameRef} className="field" value={form.name} maxLength={100} onChange={(e) => set("name", e.target.value)} autoComplete="name" />
      </Field>
      <Field label="Correo electrónico *" error={errors.email}>
        <input type="email" className="field" value={form.email} maxLength={255} onChange={(e) => set("email", e.target.value)} autoComplete="email" />
      </Field>
      <Field label="Teléfono (opcional)" error={errors.phone}>
        <input type="tel" className="field" value={form.phone} maxLength={20} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" />
      </Field>
      <Field label="Categoría de interés *" error={errors.category}>
        <select className="field" value={form.category} onChange={(e) => set("category", e.target.value)}>
          <option value="">Selecciona…</option>
          {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
          <option value="Otra">Otra</option>
        </select>
      </Field>
      <Field label="Pieza que deseas consultar *" error={errors.piece} full>
        <input className="field" value={form.piece} maxLength={200} onChange={(e) => set("piece", e.target.value)} placeholder="Nombre o descripción de la pieza" />
      </Field>
      <Field label="Mensaje *" error={errors.message} full>
        <textarea className="field min-h-32" value={form.message} maxLength={1000} onChange={(e) => set("message", e.target.value)} />
      </Field>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
        <button type="submit" className="btn-primary">Enviar consulta</button>
        <button type="button" className="btn-outline" onClick={reset}>Limpiar formulario</button>
      </div>
      <p className="text-sm text-muted-foreground sm:col-span-2">¿Prefieres llamar? <a href={business.phoneHref} className="text-primary underline underline-offset-4">{business.phone}</a></p>
    </form>
  );
}

function Field({ label, error, full, children }: { label: string; error: string | undefined; full?: boolean; children: React.ReactNode }) {
  return (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-foreground/70">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-destructive" role="alert">{error}</span>}
    </label>
  );
}
