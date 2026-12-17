import { profile, stats } from '../data';
import { DownloadIcon, GitHubIcon, MailIcon } from './Icons';

// Terminal decorativa: mismas ideas que el perfil de GitHub (marca coherente).
const lines: { prompt?: boolean; text: React.ReactNode }[] = [
  { prompt: true, text: 'whoami' },
  { text: <span className="text-ink">oscar angucho · full-stack developer</span> },
  { prompt: true, text: 'cat foco.txt' },
  { text: <span className="text-accent">ciberseguridad · web · móvil · iot</span> },
  { prompt: true, text: 'nmap -sV oscar.local --top-ports 4' },
  { text: <Port port="443/tcp" svc="frontend" ver="React · TypeScript" /> },
  { text: <Port port="3000/tcp" svc="backend" ver="Node · Express" /> },
  { text: <Port port="5555/tcp" svc="mobile" ver="Flutter · Dart" /> },
  { text: <Port port="8443/tcp" svc="hardening" ver="CSP · JWT · Zod" /> },
  { text: <span className="text-mute">Nmap done · <span className="text-accent">0 secretos expuestos</span></span> },
];

function Port({ port, svc, ver }: { port: string; svc: string; ver: string }) {
  return (
    <span className="grid grid-cols-[5.5rem_6rem_1fr] gap-2">
      <span className="text-accent">{port}</span>
      <span className="text-ink">{svc}</span>
      <span className="truncate text-soft">{ver}</span>
    </span>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="min-w-0">
          {profile.available && (
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1.5 text-xs text-soft">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              Disponible para nuevos proyectos
            </p>
          )}

          <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            {profile.name}
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-4 font-mono text-base text-accent sm:text-lg">
            {profile.role} <span className="text-mute">·</span> {profile.focus}
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">
            <span className="text-ink">{profile.headline}</span> {profile.intro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#proyectos"
              className="rounded-xl bg-accent px-5 py-3 font-semibold text-bg transition hover:brightness-110"
            >
              Ver proyectos
            </a>
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 font-medium transition hover:border-accent/50"
            >
              <DownloadIcon width={18} height={18} /> Descargar CV
            </a>
            <div className="ml-1 flex gap-1">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                className="rounded-lg p-2.5 text-soft transition hover:bg-surface hover:text-ink">
                <GitHubIcon />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Correo"
                className="rounded-lg p-2.5 text-soft transition hover:bg-surface hover:text-ink">
                <MailIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Terminal */}
        <div className="min-w-0 rounded-2xl border border-line bg-surface/90 shadow-2xl shadow-black/40 backdrop-blur">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="size-3 rounded-full bg-line" />
            <span className="size-3 rounded-full bg-line" />
            <span className="size-3 rounded-full bg-line" />
            <span className="ml-auto font-mono text-xs text-mute">oscar@kali: ~</span>
          </div>
          <div className="space-y-1.5 overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-soft">
            {lines.map((l, i) => (
              <div key={i} className="term-line whitespace-nowrap" style={{ animationDelay: `${0.25 + i * 0.22}s` }}>
                {l.prompt && (
                  <>
                    <span className="text-accent">oscar@kali</span>
                    <span className="text-mute">:~$ </span>
                  </>
                )}
                {l.prompt ? <span className="text-ink">{l.text}</span> : l.text}
              </div>
            ))}
            <div className="term-line" style={{ animationDelay: `${0.25 + lines.length * 0.22}s` }}>
              <span className="text-accent">oscar@kali</span>
              <span className="text-mute">:~$ </span>
              <span className="caret inline-block h-4 w-2 translate-y-0.5 bg-accent" />
            </div>
          </div>
        </div>
      </div>

      {/* Cifras reales */}
      <div className="relative mx-auto mt-20 max-w-6xl px-5 sm:px-8">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse bg-bg px-6 py-6">
              <dt className="mt-1 text-sm text-soft">{s.label}</dt>
              <dd className="font-mono text-3xl font-semibold text-ink">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
