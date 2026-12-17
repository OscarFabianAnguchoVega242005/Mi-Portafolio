import { useState } from 'react';
import { about, categories, languages, principles, profile, projects, security, skillGroups } from '../data';
import type { Category, Project } from '../data';
import { ArrowIcon, ShieldIcon } from './Icons';

export function SectionHeader({ index, title, lead }: { index: string; title: string; lead?: string }) {
  return (
    <div className="reveal mb-12 max-w-2xl">
      <p className="font-mono text-sm text-accent">
        <span className="text-mute">// </span>
        {index}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {lead && <p className="mt-4 text-lg leading-relaxed text-soft">{lead}</p>}
    </div>
  );
}

function Section({ id, children, className = '' }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`border-t border-line py-24 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

/* ───────────── Sobre mí ───────────── */
export function About() {
  const facts = [
    { k: 'Ubicación', v: profile.location },
    { k: 'Estudios', v: profile.studies },
    { k: 'Empresa', v: profile.company },
  ];
  return (
    <Section id="sobre-mi">
      <SectionHeader index="01 · sobre mí" title="Desarrollador con mentalidad de atacante" />
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div className="reveal space-y-5 text-lg leading-relaxed text-soft">
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <dl className="grid gap-4 pt-4 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.k} className="border-l-2 border-accent/60 pl-4">
                <dt className="text-xs uppercase tracking-wider text-mute">{f.k}</dt>
                <dd className="mt-1 text-sm text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="reveal rounded-2xl border border-line bg-surface p-7">
          <h3 className="font-mono text-sm text-accent">cómo trabajo</h3>
          <ul className="mt-5 space-y-4">
            {principles.map((p) => (
              <li key={p} className="flex gap-3 text-ink">
                <span className="mt-0.5 font-mono text-accent">[+]</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ───────────── Proyectos ───────────── */
function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="reveal group flex flex-col rounded-2xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40">
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-xs text-accent">{p.kicker}</p>
        {p.status && (
          <span className="shrink-0 rounded-full border border-line px-2.5 py-0.5 text-xs text-soft">{p.status}</span>
        )}
      </div>
      <h3 className="mt-3 text-xl font-semibold tracking-tight">{p.name}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-soft">{p.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <li key={t} className="rounded-md bg-surface-2 px-2 py-1 font-mono text-xs text-soft">
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center gap-4 border-t border-line pt-4 text-sm">
        {p.demo && (
          <a href={p.demo.url} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline">
            {p.demo.label} <ArrowIcon width={15} height={15} />
          </a>
        )}
        {(
          <a href={p.repo} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-soft hover:text-ink">
            Código <ArrowIcon width={15} height={15} />
          </a>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Category | 'todos'>('todos');
  const list = projects.filter((p) => filter === 'todos' || p.category === filter);
  return (
    <Section id="proyectos">
      <SectionHeader
        index="02 · proyectos"
        title="Lo que he construido"
        lead="Proyectos con código público: de clientes, de la universidad y propios. Los que están en línea tienen enlace para probarlos."
      />
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filtrar proyectos">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={filter === c.id}
            onClick={() => setFilter(c.id)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              filter === c.id
                ? 'border-accent bg-accent text-bg font-semibold'
                : 'border-line text-soft hover:border-accent/40 hover:text-ink'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <ProjectCard key={p.name} p={p} />
        ))}
      </div>
    </Section>
  );
}

/* ───────────── Habilidades ───────────── */
export function Skills() {
  const top = Math.max(...languages.map((l) => l.pct));
  return (
    <Section id="habilidades">
      <SectionHeader
        index="03 · habilidades"
        title="Stack y nivel"
        lead="Solo lo que uso de verdad en mis repositorios. El nivel es mi autoevaluación honesta."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((g) => (
          <div key={g.area} className="reveal rounded-2xl border border-line bg-surface p-6">
            <div className="flex items-baseline justify-between">
              <h3 className={`font-semibold ${g.area === 'Seguridad' ? 'text-accent' : ''}`}>{g.area}</h3>
              <span className="font-mono text-sm text-soft">{g.level}%</span>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2">
              <div className="bar-fill h-full rounded-full bg-accent" style={{ width: `${g.level}%` }} />
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {g.items.map((t) => (
                <li key={t} className="rounded-md border border-line px-2.5 py-1 text-sm text-soft">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="reveal mt-5 rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-semibold">Código en mis repositorios públicos</h3>
          <p className="text-sm text-mute">* SQL no se publica en GitHub, por seguridad</p>
        </div>
        <ul className="mt-6 grid gap-x-12 gap-y-4 sm:grid-cols-2">
          {languages.map((l) => (
            <li key={l.name} className="grid grid-cols-[6.5rem_1fr_3.5rem] items-center gap-3">
              <span className="text-sm text-ink">{l.name}</span>
              <span className="h-1.5 overflow-hidden rounded-full bg-surface-2">
                <span className="bar-fill block h-full rounded-full bg-accent"
                  style={{ width: `${Math.max((l.pct / top) * 100, 2)}%` }} />
              </span>
              <span className="text-right font-mono text-sm text-soft">{l.pct}%</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ───────────── Seguridad ───────────── */
export function Security() {
  return (
    <Section id="seguridad" className="bg-surface/40">
      <SectionHeader
        index="04 · seguridad"
        title="Cómo protejo lo que construyo"
        lead="La seguridad no es un extra al final del proyecto. Esto es lo que aplico en cada sistema que publico."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {security.map((s) => (
          <div key={s.title} className="reveal rounded-2xl border border-line bg-bg p-6">
            <ShieldIcon className="text-accent" width={22} height={22} />
            <h3 className="mt-4 font-semibold">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-soft">{s.text}</p>
          </div>
        ))}
      </div>
      <p className="reveal mt-8 font-mono text-sm text-mute">
        <span className="text-accent">$</span> regla #1: sin autorización no hay prueba. White hat, siempre.
      </p>
    </Section>
  );
}

