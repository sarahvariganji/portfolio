import { BrainCircuit, Code2, Library, ScanEye, Wrench } from 'lucide-react'
import { skillGroups } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const icons = { Code2, BrainCircuit, Library, ScanEye, Wrench }

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading title="Technical skills" subtitle="Languages, libraries, and tools I work with." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = icons[g.icon] || Code2
          return (
            <Reveal key={g.title} delay={i * 60}>
              <div className="card h-full hover:border-violet/60">
                <div className="mb-4 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-violet/15 text-violet-soft"><Icon size={20} /></span>
                  <h3 className="font-display text-lg font-medium">{g.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-full border border-line bg-navy-900 px-3 py-1 text-sm text-mist">{s}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
