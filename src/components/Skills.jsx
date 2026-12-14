import { Cloud, Cpu, FileText, Layers, Leaf, Map } from 'lucide-react'
import { skills, tools } from '../data/content'
import { Reveal } from '../hooks/useReveal'
import ToolLogo from './ToolLogo'

const icons = { map: Map, layers: Layers, cpu: Cpu, cloud: Cloud, leaf: Leaf, file: FileText }
const palette = ['bg-brand-blue text-white']

export default function Skills() {
  return (
    <section id="skills" className="bg-white">
      <div className="section">
        <Reveal className="text-center">
          <p className="section-eyebrow">what I can do</p>
          <h2 className="section-title mt-1">
            My <span className="font-script font-normal">skills</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <Reveal key={s.title} delay={i * 80}>
                <article
                  className={`group h-full rounded-3xl p-6 shadow-soft transition duration-300 hover:-translate-y-1.5 hover:rotate-[-0.5deg] ${palette[i % palette.length]}`}
                >
                  <Icon size={28} className="opacity-90" />
                  <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-wide">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/85">{s.text}</p>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-14">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-slate-500">
            Tools I work with
          </p>
          <ul className="mt-5 flex flex-wrap justify-center gap-3">
            {tools.map((t) => (
              <li
                key={t.name}
                className="flex items-center gap-2.5 rounded-full bg-slate-100 py-2.5 pl-4 pr-6 text-[15px] font-medium text-slate-800 transition hover:-translate-y-0.5 hover:bg-slate-200/70"
              >
                <ToolLogo tool={t} variant="plain" className="h-6 w-6" />
                {t.name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
