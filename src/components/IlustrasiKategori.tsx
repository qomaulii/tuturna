import type { ReactNode } from 'react'
import type { IdKategori } from '../data/topik'

const GAMBAR: Record<IdKategori, ReactNode> = {
  mix: (
    <>
      <rect x="18" y="22" width="38" height="54" rx="8" fill="#B9A6D0" transform="rotate(-16 37 49)" />
      <rect x="64" y="22" width="38" height="54" rx="8" fill="#F0D3DA" transform="rotate(16 83 49)" />
      <rect x="40" y="12" width="40" height="58" rx="8" fill="#FFF9FA" />
      <path d="M52 33C52 22 69 22 69 33C69 41 60 40 60 48M60 58V58.5" fill="none" stroke="#6B1F2F" strokeWidth="6" />
    </>
  ),
  istilah: (
    <>
      <path d="M22 8H98A14 14 0 0 1 112 22V44A14 14 0 0 1 98 58H56L38 76V58H22A14 14 0 0 1 8 44V22A14 14 0 0 1 22 8Z" fill="#FFF9FA" />
      <path d="M38 24L33 44M54 24L49 44M30 30H56M28 38H54" fill="none" stroke="#6B1F2F" strokeWidth="5" />
      <path d="M70 26H96M70 40H88" fill="none" stroke="#B9A6D0" strokeWidth="7" />
    </>
  ),
  kos: (
    <>
      <path d="M44 26C38 18 50 14 44 5M62 26C56 18 68 14 62 5M80 26C74 18 86 14 80 5" fill="none" stroke="#B9A6D0" strokeWidth="5" />
      <path d="M12 38H108C108 60 92 76 76 78H44C28 76 12 60 12 38Z" fill="#6B1F2F" />
      <path d="M20 38C26 28 36 46 44 36C52 28 60 46 68 36C76 28 86 46 100 38" fill="none" stroke="#E9B27A" strokeWidth="7" />
      <path d="M70 34L108 10M80 36L114 18" fill="none" stroke="#3A1F3F" strokeWidth="5" />
      <path d="M30 54C34 62 38 66 44 69" fill="none" stroke="#F0D3DA" strokeWidth="5" />
    </>
  ),
  keranjang: (
    <>
      <path d="M36 36L50 10M84 36L70 10" fill="none" stroke="#3A1F3F" strokeWidth="6" />
      <rect x="42" y="16" width="22" height="26" rx="4" fill="#F0D3DA" />
      <circle cx="74" cy="30" r="12" fill="#FFF9FA" />
      <path d="M14 36H106L96 74A6 6 0 0 1 90 79H30A6 6 0 0 1 24 74Z" fill="#6B1F2F" />
      <path d="M42 50L45 66M60 50V66M78 50L75 66" fill="none" stroke="#F0D3DA" strokeWidth="6" />
    </>
  ),
  overthinking: (
    <>
      <path d="M70 6A34 34 0 1 0 100 54A28 28 0 0 1 70 6Z" fill="#F0D3DA" />
      <path d="M94 12V26M87 19H101M22 18V28M17 23H27" fill="none" stroke="#FFF9FA" strokeWidth="4" />
      <path d="M20 78A11 11 0 0 1 24 57A15 15 0 0 1 52 55A12 12 0 0 1 66 78Z" fill="#B9A6D0" />
    </>
  ),
  nostalgia: (
    <>
      <rect x="8" y="10" width="104" height="66" rx="10" fill="#6B1F2F" />
      <rect x="20" y="20" width="80" height="32" rx="6" fill="#F0D3DA" />
      <circle cx="42" cy="37" r="10" fill="#3A1F3F" />
      <circle cx="78" cy="37" r="10" fill="#3A1F3F" />
      <circle cx="42" cy="37" r="4" fill="#FFF9FA" />
      <circle cx="78" cy="37" r="4" fill="#FFF9FA" />
      <path d="M36 76L42 61H78L84 76Z" fill="#B9A6D0" />
    </>
  ),
  kejadian: (
    <>
      <circle cx="52" cy="14" r="10" fill="#FFF9FA" />
      <circle cx="68" cy="9" r="9" fill="#FFF9FA" />
      <circle cx="80" cy="18" r="7" fill="#FFF9FA" />
      <path d="M4 78L46 30H74L116 78Z" fill="#3A1F3F" />
      <path d="M46 30H74L82 39L73 47L64 39L55 50L47 42L38 39Z" fill="#8E2440" />
      <path d="M60 78L88 52L116 78Z" fill="#6B1F2F" />
    </>
  ),
  canggih: (
    <>
      <path d="M60 18V8" fill="none" stroke="#F0D3DA" strokeWidth="5" />
      <circle cx="60" cy="7" r="6" fill="#F0D3DA" />
      <rect x="8" y="36" width="14" height="24" rx="6" fill="#F0D3DA" />
      <rect x="98" y="36" width="14" height="24" rx="6" fill="#F0D3DA" />
      <rect x="18" y="18" width="84" height="60" rx="18" fill="#B9A6D0" />
      <rect x="28" y="28" width="64" height="40" rx="12" fill="#3A1F3F" />
      <path d="M44 42V46M76 42V46M50 56C55 61 65 61 70 56" fill="none" stroke="#FFF9FA" strokeWidth="6" />
    </>
  ),
}

export function IlustrasiKategori({ id }: { id: IdKategori }) {
  return (
    <svg className="ilustrasi" viewBox="0 0 120 84" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {GAMBAR[id]}
    </svg>
  )
}
