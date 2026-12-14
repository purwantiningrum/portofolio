import { Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/content'
import { Reveal, asset } from '../hooks/useReveal'

// Ganti di sini, atau tambahkan  linkedin: '...'  di profile (src/data/content.js).
const LINKEDIN_URL = 'https://www.linkedin.com/in/purwantiningrum-arum/'

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

export default function Contact() {
  const linkedinUrl = profile.linkedin || LINKEDIN_URL

  // Tiap tombol berupa logo bulat yang langsung membuka tujuannya di tab baru.
  const links = [
    {
      label: 'WhatsApp',
      title: `WhatsApp: ${profile.phone}`,
      href: `https://wa.me/${profile.whatsapp}`,
      icon: <WhatsAppIcon />,
    },
    {
      label: 'Email',
      title: `Email: ${profile.email}`,
      href: `https://mail.google.com/mail/u/0/?fs=1&tf=cm&to=${encodeURIComponent(profile.email)}`,
      icon: <Mail size={28} />,
    },
    {
      label: 'LinkedIn',
      title: 'LinkedIn',
      href: linkedinUrl,
      icon: <Linkedin size={28} />,
    },
  ]

  return (
    <section id="contact" className="relative isolate overflow-hidden">
      <img
        src={asset(profile.contactImage)}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-brand-navy/85" />

      <div className="section text-center text-white">
        <Reveal>
          <h2 className="font-script text-6xl leading-none text-white drop-shadow sm:text-8xl">
            Let&apos;s Work
          </h2>
          <p className="mt-2 font-script text-2xl text-brand-sky sm:text-3xl">contact me</p>
        </Reveal>

        <Reveal delay={120}>
          <ul className="mt-12 flex items-center justify-center gap-5 sm:gap-6">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={l.label}
                  title={l.title}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand-blue shadow-soft ring-4 ring-white/20 transition duration-300 hover:-translate-y-1 hover:bg-brand-blue hover:text-white hover:ring-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-sky sm:h-20 sm:w-20"
                >
                  {l.icon}
                </a>
              </li>
            ))}
          </ul>

          <p className="mx-auto mt-8 max-w-md text-sm text-white/80">
            Based in {profile.location}. Open to collaborations in spatial planning, environmental
            analysis and ecosystem services.
          </p>
        </Reveal>
      </div>
    </section>
  )
}