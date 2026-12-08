import { useState } from 'react'
import { Github, Linkedin, Mail, Send } from 'lucide-react'
import { profile } from '../data/content.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const links = [
  { label: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin, external: true },
  { label: 'GitHub', href: profile.github, icon: Github, external: true },
]

const field = 'w-full rounded-lg border border-line bg-navy-900 px-4 py-2.5 text-mist placeholder:text-dim/60 focus:border-violet-soft focus:outline-none'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const update = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setSent(false) }

  // No backend needed: opens the visitor's email app with the message filled in.
  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="section">
      <SectionHeading title="Contact" subtitle="Open to internships and placement opportunities. Send a message or connect online." />
      <div className="grid gap-8 md:grid-cols-2">
        <Reveal>
          <ul className="space-y-4">
            {links.map(({ label, href, icon: Icon, external }) => (
              <li key={href}>
                <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                   className="card flex items-center gap-4 py-4 hover:border-violet/60">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-violet/15 text-violet-soft"><Icon size={20} /></span>
                  <span className="break-all text-mist">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100}>
          <form onSubmit={onSubmit} className="card space-y-4">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm text-dim">Name</label>
              <input id="name" required value={form.name} onChange={update('name')} className={field} placeholder="Your name" autoComplete="name" />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm text-dim">Email</label>
              <input id="email" type="email" required value={form.email} onChange={update('email')} className={field} placeholder="you@example.com" autoComplete="email" />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm text-dim">Message</label>
              <textarea id="message" required rows={5} value={form.message} onChange={update('message')} className={field} placeholder="How can I help?" />
            </div>
            <button type="submit" className="btn btn-primary w-full"><Send size={16} /> Send message</button>
            {sent && <p role="status" className="text-sm text-azure-soft">Your email app should open with the message ready to send.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
