import { about } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function About() {
  return (
    <section id="about" className="section">
      <Reveal>
        <SectionHeading title="About me" />
        <div className="max-w-3xl space-y-5 text-base leading-relaxed text-dim sm:text-lg">
          {about.map((p) => <p key={p}>{p}</p>)}
        </div>
      </Reveal>
    </section>
  )
}
