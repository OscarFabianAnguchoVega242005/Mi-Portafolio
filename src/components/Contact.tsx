import { useState } from 'react';
import { profile } from '../data';
import { GitHubIcon, MailIcon, PinIcon, SendIcon, WhatsAppIcon } from './Icons';
import { SectionHeader } from './Sections';

const channels = [
  { icon: MailIcon, label: 'Correo', value: profile.email, href: `mailto:${profile.email}` },
  { icon: WhatsAppIcon, label: 'WhatsApp', value: profile.phone, href: `https://wa.me/${profile.whatsapp}` },
  { icon: GitHubIcon, label: 'GitHub', value: 'OscarFabianAnguchoVega242005', href: profile.github },
  { icon: PinIcon, label: 'Ubicación', value: profile.location },
];

const field =
  'w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-mute transition focus:border-accent/60 focus:outline-none';

export function Contact() {
  const [sent, setSent] = useState(false);

  // El formulario no guarda nada: arma el mensaje y abre WhatsApp.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text =
      `Hola Oscar, te escribo desde tu portafolio.\n\n` +
      `Nombre: ${d.get('nombre')}\nCorreo: ${d.get('correo')}\n\n${d.get('mensaje')}`;
    window.open(`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contacto" className="border-t border-line py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="05 · contacto"
          title="¿Tienes un proyecto en mente?"
          lead="Cuéntame qué necesitas: una página, una app, un sistema o una revisión de seguridad. Respondo rápido."
        />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <ul className="reveal space-y-3">
            {channels.map(({ icon: Icon, label, value, href }) => {
              const inner = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-accent">
                    <Icon />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-mute">{label}</span>
                    <span className="block truncate text-ink">{value}</span>
                  </span>
                </>
              );
              const cls = 'flex items-center gap-4 rounded-2xl border border-line bg-surface p-4';
              return (
                <li key={label}>
                  {href ? (
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                      className={`${cls} transition hover:border-accent/40`}>
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <form onSubmit={onSubmit} className="reveal rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm text-soft">Nombre</span>
                <input name="nombre" required maxLength={80} autoComplete="name" className={field} placeholder="Tu nombre" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-soft">Correo</span>
                <input name="correo" type="email" required maxLength={120} autoComplete="email" className={field} placeholder="tu@correo.com" />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-2 block text-sm text-soft">Mensaje</span>
              <textarea name="mensaje" required maxLength={1500} rows={5} className={`${field} resize-y`}
                placeholder="Cuéntame sobre tu proyecto…" />
            </label>
            <button type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 font-semibold text-bg transition hover:brightness-110 sm:w-auto">
              <SendIcon width={18} height={18} /> Enviar por WhatsApp
            </button>
            <p className="mt-4 text-sm text-mute" aria-live="polite">
              {sent ? 'Listo: se abrió WhatsApp con tu mensaje. Solo falta enviarlo.' : 'Tus datos no se guardan en ningún servidor.'}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-mute sm:flex-row sm:px-8">
        <p suppressHydrationWarning>
          © {new Date().getFullYear()} {profile.fullName}
        </p>
        <p className="font-mono">
          <span className="text-accent">$</span> hecho a mano · sin rastreadores · rápido
        </p>
      </div>
    </footer>
  );
}
