import { LINK_SARAN } from '../data/isi'

/** Tanpa onTentang, link Tentang tidak tampil. Dipakai saat user sudah berada di halaman Tentang. */
export function Footer({ onTentang }: { onTentang?: () => void }) {
  return (
    <footer>
      <p>Rekamanmu tetap di perangkatmu, tidak dikirim ke server.</p>
      <div className="footer-kanan">
        {onTentang && (
          <button type="button" className="tautan" onClick={onTentang}>
            Tentang
          </button>
        )}
        {LINK_SARAN && (
          <a className="tautan" href={LINK_SARAN} target="_blank" rel="noreferrer">
            Saran
          </a>
        )}
        <p>© 2026 TUTURNA</p>
      </div>
    </footer>
  )
}
