import { useEffect, useMemo, useState } from 'react'
import { ExternalLink, X, BookOpenCheck } from 'lucide-react'
import { projectCategories, projects } from '../data/content'
import { Reveal, asset } from '../hooks/useReveal'

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-slate-700 shadow hover:bg-brand-mist"
        >
          <X size={20} />
        </button>

        <div className="bg-slate-100 p-4 sm:p-6">
          <img
            src={asset(project.image)}
            alt={project.title}
            className="mx-auto max-h-[50vh] w-auto max-w-full rounded-xl object-contain shadow-soft"
          />
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">
            {project.category}
          </p>
          <h3 className="mt-2 font-display text-xl font-bold leading-snug text-brand-ink sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-4 text-[15px] leading-7 text-slate-700">{project.description}</p>

          {project.publication && (
            <p className="mt-4 flex items-start gap-2 rounded-xl bg-brand-mist p-3 text-sm text-slate-700">
              <BookOpenCheck size={18} className="mt-0.5 shrink-0 text-brand-blue" />
              {project.publication}
            </p>
          )}

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <li
                key={t}
                className="rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold text-brand-blue"
              >
                {t}
              </li>
            ))}
          </ul>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="btn mt-6 bg-brand-blue text-white hover:bg-brand-navy"
            >
              Read the paper <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [active, setActive] = useState('All')
  const [selected, setSelected] = useState(null)

  const visible = useMemo(
    () => (active === 'All' ? projects : projects.filter((p) => p.category === active)),
    [active],
  )

  return (
    <section id="work" className="bg-gradient-to-b from-white to-slate-50">
      <div className="section">
        <Reveal className="text-center">
          <p className="section-eyebrow">work and research projects</p>
          <h2 className="section-title mt-1">
            Selected <span className="font-script font-normal">work</span>
          </h2>
        </Reveal>

        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter projects">
          {projectCategories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={active === c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                active === c
                  ? 'bg-brand-blue text-white shadow-soft'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 90}>
              <button
                type="button"
                onClick={() => setSelected(p)}
                className="group flex h-full w-full flex-col overflow-hidden rounded-3xl bg-white text-left shadow-soft ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1.5 hover:ring-brand-blue/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={asset(p.image)}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {p.badge && (
                    <span className="absolute left-3 top-3 rounded-full bg-brand-blue px-3 py-1 text-[11px] font-bold text-white shadow">
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-brand-blue">
                    {p.category}
                  </p>
                  <h3 className="mt-1 line-clamp-3 font-display text-lg font-bold leading-snug text-brand-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{p.short}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.tags.slice(0, 3).map((t) => (
                      <li
                        key={t}
                        className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto pt-4 text-sm font-semibold text-brand-blue group-hover:underline">
                    View details →
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
