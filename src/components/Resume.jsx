import { Download, FileText } from 'lucide-react'
import { profile } from '../data/content.js'
import Reveal from './Reveal.jsx'

export default function Resume() {
  return (
    <section id="resume" className="section">
      <Reveal>
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-gradient-to-br from-navy-800 to-navy-700 p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-azure/15 text-azure-soft"><FileText size={24} /></span>
            <div>
              <h2 className="font-display text-2xl font-semibold">Resume</h2>
              <p className="mt-2 max-w-md text-dim">Download my resume for details on my education, projects, and skills.</p>
            </div>
          </div>
          <a href={`${import.meta.env.BASE_URL}${profile.resumePath}`} download className="btn btn-primary px-7 py-3">
            <Download size={18} /> Download Resume
          </a>
        </div>
      </Reveal>
    </section>
  )
}
