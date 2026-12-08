import { ArrowRight, Download } from 'lucide-react'
import { profile } from '../data/content.js'
import HeroVisual from './HeroVisual.jsx'
import Reveal from './Reveal.jsx'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-violet/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-32 sm:px-8 md:grid-cols-2 md:pt-40">
        <Reveal>
          <p className="mb-4 text-sm font-medium text-azure-soft">Hi, I&apos;m {profile.name}</p>
          <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            AI/ML enthusiast and{' '}
            <span className="bg-gradient-to-r from-violet-soft to-azure-soft bg-clip-text text-transparent">Python developer</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-dim sm:text-lg">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">View Projects <ArrowRight size={16} /></a>
            <a href={`${import.meta.env.BASE_URL}${profile.resumePath}`} download className="btn btn-ghost">
              <Download size={16} /> Download Resume
            </a>
          </div>
        </Reveal>
        <Reveal delay={150} className="flex justify-center md:justify-end">
          <HeroVisual />
        </Reveal>
      </div>
    </section>
  )
}
