import { profile } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="border-t border-line py-8 text-center text-sm text-dim">
      &copy; {new Date().getFullYear()} {profile.name}. Built with React, Vite, and Tailwind CSS.
    </footer>
  )
}
