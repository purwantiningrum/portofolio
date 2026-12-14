import { useState } from 'react'
import { asset } from '../hooks/useReveal'

/**
 * Menampilkan logo tool. Jika logo tidak ada / gagal dimuat,
 * otomatis diganti badge berisi singkatan (tool.short).
 *
 * variant="tile"  -> logo di dalam kotak putih (dipakai di Hero)
 * variant="plain" -> logo polos tanpa kotak (dipakai di chip Skills)
 */
export default function ToolLogo({ tool, variant = 'tile', className = 'h-12 w-12' }) {
  const [failed, setFailed] = useState(false)

  const src = tool.logo
    ? tool.logo.startsWith('http')
      ? tool.logo
      : asset(tool.logo)
    : null

  if (!src || failed) {
    return (
      <span
        className={`flex shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white bg-brand-blue ${className}`}
      >
        {tool.short}
      </span>
    )
  }

  const box = variant === 'tile' ? 'rounded-xl bg-white p-2 ring-1 ring-slate-200' : ''

  return (
    <span className={`flex shrink-0 items-center justify-center ${box} ${className}`}>
      <img
        src={src}
        alt=""
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain"
      />
    </span>
  )
}
