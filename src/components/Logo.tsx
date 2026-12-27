import logo from '../assets/logo.svg'

// Mau ganti logo? Timpa file src/assets/logo.svg. Semua layar ikut berubah. Ikon tab ada di public/favicon.svg.
export function Logo({ onKlik }: { onKlik: () => void }) {
  return (
    <button type="button" className="logo" onClick={onKlik} aria-label="tuturna, kembali ke awal">
      <img src={logo} alt="" />
    </button>
  )
}
