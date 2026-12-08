import { ExternalLink, Github } from 'lucide-react'
import { projects } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function LinkButton({ href, icon: Icon, label, primary, missingLabel }) {
  if (!href) {
    return (
      <span className="btn btn-disabled" aria-disabled="true" title="Link not added yet. Edit src/data/content.js">
        <Icon size={16} /> {missingLabel}
      </span>
    )
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn ${primary ? 'btn-primary' : 'btn-ghost'}`}>
      <Icon size={16} /> {label}
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHeading title="Projects" subtitle="Things I have built and deployed." />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={(i % 2) * 80}>
            <article className="card flex h-full flex-col hover:-translate-y-1 hover:border-violet/60">
              <h3 className="font-display text-xl font-medium">{p.name}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-dim">{p.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tech.length > 0 ? p.tech.map((t) => (
                  <li key={t} className="rounded-md bg-azure/10 px-2.5 py-1 text-xs font-medium text-azure-soft">{t}</li>
                )) : (
                  <li className="rounded-md border border-dashed border-line px-2.5 py-1 text-xs text-dim/70">Technologies: add in content.js</li>
                )}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <LinkButton href={p.github} icon={Github} label="GitHub" missingLabel="GitHub link needed" />
                <LinkButton href={p.demo} icon={ExternalLink} label={p.demoLabel || 'Live Demo'} primary missingLabel="Demo link needed" />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
