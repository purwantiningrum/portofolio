import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-slate-900 py-8 text-center text-sm text-slate-400">
      <p>
        © 2026 <span className="font-semibold text-white">{profile.name}</span> · {profile.role} ·{' '}
        {profile.location}
      </p>
    </footer>
  )
}
