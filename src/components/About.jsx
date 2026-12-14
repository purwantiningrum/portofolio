import { about, profile, projects } from '../data/content'
import { Reveal, asset } from '../hooks/useReveal'

export default function About() {
  const published = projects.filter((p) => p.badge?.startsWith('Published')).length

  // Urutan di kode = urutan di HP (foto -> teks -> angka).
  // Di layar lebar (lg), foto + angka ditaruh di kolom kanan, teks di kolom kiri.
  return (
    <section id="about" className="bg-white">
      <div className="section">
        <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-[1.4fr_1fr] lg:gap-y-8">
          {/* Foto */}
          <Reveal delay={150} className="mx-auto w-full max-w-sm lg:col-start-2 lg:row-start-1">
            <div className="relative">
              <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-sky to-brand-blue opacity-80 blur-sm" />
              <div className="overflow-hidden rounded-[2rem] bg-gradient-to-b from-sky-100 to-white shadow-soft ring-1 ring-slate-200">
                <img
                  src={asset(profile.photo)}
                  alt={`Portrait of ${profile.name}`}
                  className="mx-auto h-auto w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>

          {/* Teks About me */}
          <Reveal className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <p className="section-eyebrow">About me</p>
            <h2 className="mt-1 font-script text-4xl leading-tight sm:text-6xl">
              <span className="text-brand-ink">{profile.headline[0]}</span>
              <br />
              <span className="text-brand-blue">{profile.headline[1]}</span>
            </h2>

            <div className="mt-8 space-y-5 text-justify text-[15px] leading-7 text-slate-700 sm:text-base">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <ul className="mt-6 flex flex-wrap gap-2">
              {about.workflow.map((w) => (
                <li
                  key={w}
                  className="rounded-full bg-brand-blue/10 px-4 py-1.5 text-xs font-semibold text-brand-blue"
                >
                  {w}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Angka ringkas */}
          <Reveal delay={200} className="mx-auto w-full max-w-sm lg:col-start-2 lg:row-start-2">
            <dl className="grid grid-cols-3 gap-3 text-center">
              {[
                [projects.length, 'Projects'],
                [published, 'Publications'],
                [3, 'Institutions'],
              ].map(([n, label]) => (
                <div key={label} className="rounded-2xl bg-slate-50 py-4 ring-1 ring-slate-200">
                  <dt className="font-display text-3xl font-bold text-brand-blue">{n}</dt>
                  <dd className="text-xs font-medium text-slate-500">{label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}