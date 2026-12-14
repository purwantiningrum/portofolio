import { GraduationCap, MapPin } from 'lucide-react'
import { education } from '../data/content'
import { Reveal, asset } from '../hooks/useReveal'

export default function Education() {
  return (
    <section id="education" className="bg-gradient-to-b from-slate-50 to-white">
      <div className="section">
        <Reveal className="text-center">
          <p className="section-eyebrow">where did I get my skills from</p>
          <h2 className="section-title mt-1">
            My <span className="font-script font-normal">education</span>
          </h2>
        </Reveal>

        <ol className="relative mx-auto mt-14 max-w-3xl border-l-2 border-brand-blue/25 pl-8 sm:pl-10">
          {education.map((e, i) => (
            <Reveal as="li" key={e.school} delay={i * 120} className="relative mb-10 last:mb-0">
              <span className="absolute -left-[2.85rem] top-1 flex h-8 w-8 items-center justify-center rounded-full bg-brand-blue text-white ring-4 ring-white sm:-left-[3.3rem]">
                <GraduationCap size={16} />
              </span>
              <div className="flex items-start gap-5 rounded-2xl bg-white p-6 shadow-soft ring-1 ring-slate-200 transition hover:-translate-y-1">
                {e.logo && (
                  <img
                    src={asset(e.logo)}
                    alt={`Logo ${e.school}`}
                    loading="lazy"
                    onError={(ev) => {
                      ev.currentTarget.style.display = 'none'
                    }}
                    className="h-16 w-16 shrink-0 object-contain sm:h-20 sm:w-20"
                  />
                )}
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">
                    {e.period}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-brand-ink">{e.school}</h3>
                  <p className="mt-1 text-sm font-medium uppercase tracking-wide text-slate-600">
                    {e.degree}
                  </p>
                  <p className="mt-3 inline-flex items-center gap-1 text-xs text-slate-500">
                    <MapPin size={12} /> {e.place}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
