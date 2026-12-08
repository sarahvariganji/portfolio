import { BadgeCheck, Sparkles, Trophy } from 'lucide-react'
import { achievements } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const icons = { BadgeCheck, Trophy, Sparkles }

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <SectionHeading title="Achievements" subtitle="Certifications, hackathons, and technical milestones." />
      <div className="grid gap-5 md:grid-cols-3">
        {achievements.map((g, i) => {
          const Icon = icons[g.icon] || Sparkles
          return (
            <Reveal key={g.title} delay={i * 70}>
              <div className="card h-full">
                <div className="mb-4 flex items-center gap-3">
                  <Icon size={20} className="text-violet-soft" />
                  <h3 className="font-display text-lg font-medium">{g.title}</h3>
                </div>
                <ul className="space-y-3">
                  {g.items.map((it) => (
                    <li key={it.name} className="rounded-lg border border-dashed border-line p-3">
                      <p className="font-medium text-mist">{it.name}</p>
                      <p className="text-sm text-dim">{it.detail}</p>
                    </li>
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
