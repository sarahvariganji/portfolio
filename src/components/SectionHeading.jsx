export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="heading">{title}</h2>
      {subtitle && <p className="mt-3 text-dim">{subtitle}</p>}
      <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-violet to-azure" />
    </div>
  )
}
