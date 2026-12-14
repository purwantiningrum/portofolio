import { ArrowDown, Mail } from 'lucide-react'
import { profile } from '../data/content'
import { asset } from '../hooks/useReveal'

export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-screen items-center overflow-hidden">
      <img
        src={asset(profile.heroImage)}
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-sky-900/50 via-sky-700/10 to-slate-900/70" />

      <div className="mx-auto w-full max-w-6xl px-5 pb-20 pt-28 sm:px-8">
        <div className="text-white">
          {/* Nama: ukuran menyesuaikan lebar layar */}
          <h1 className="mb-4 font-display text-[clamp(1.75rem,8vw,4rem)] leading-none text-white lg:text-[clamp(2.25rem,4.7vw,4rem)]">
            {profile.name}
          </h1>
          <p className="font-display text-lg font-semibold uppercase tracking-[0.18em] sm:text-xl">
            {profile.role}
          </p>
          <p className="mt-3 max-w-xl font-display text-sm font-semibold sm:text-base">
            {profile.tagline}
          </p>

          <p className="mt-6 max-w-lg text-base text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] sm:text-lg">
            {profile.headline[0]} <span className="font-semibold">{profile.headline[1]}</span>
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn bg-white text-brand-navy hover:bg-brand-sky">
              View my work <ArrowDown size={16} />
            </a>
            <a
              href={`https://mail.google.com/mail/u/0/?fs=1&tf=cm&to=${encodeURIComponent(profile.email)}`}
              target="_blank"
              rel="noreferrer"
              className="btn border border-white/60 text-white hover:bg-white hover:text-brand-ink"
            >
              <Mail size={16} /> Contact me
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}