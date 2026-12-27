import { useEffect } from 'react'
import { Judul } from '../components/Judul'
import { Maskot } from '../components/Maskot'
import type { Topik } from '../data/topik'

const LAMA_KOCOK = 1000 // milidetik, sama dengan animasi di style.css

type Props = { topik: Topik; terbuka: Topik | null; onTerbuka: (t: Topik) => void; onGanti: () => void; onMulai: () => void }

export function Kartu({ topik, terbuka, onTerbuka, onGanti, onMulai }: Props) {
  // Topik baru dikocok dulu. Topik yang sudah terbuka (saat user kembali) langsung tampil.
  const mengocok = terbuka !== topik

  useEffect(() => {
    if (!mengocok) return
    const cepat = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = setTimeout(() => onTerbuka(topik), cepat ? 0 : LAMA_KOCOK)
    return () => clearTimeout(id)
  }, [topik, mengocok, onTerbuka])

  return (
    <main className="dua-kolom">
      <section className="kolom-maskot">
        <Judul>Ini topikmu. Mau ngomong apa?</Judul>
        <Maskot ekspresi="sapa" kata="Kurang cocok? Ganti saja, santai." />
      </section>
      <section className="kolom-kartu">
        <div className={mengocok ? 'kipas mengocok' : 'kipas'}>
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className={`kartu punggung p${n}`} aria-hidden="true" />
          ))}
          <div className="kartu depan" aria-live="polite">
            {mengocok ? (
              <svg className="balon-kartu" width="130" height="120" viewBox="0 0 130 120" aria-hidden="true">
                <path d="M30 5H100A25 25 0 0 1 125 30V65A25 25 0 0 1 100 90H62L34 116V90H30A25 25 0 0 1 5 65V30A25 25 0 0 1 30 5Z" />
              </svg>
            ) : (
              <>
                <p className="nama-kategori">{topik.kategori}</p>
                <p className="teks-topik">{topik.teks}</p>
                <svg className="gelombang-kecil" width="76" height="40" viewBox="0 0 76 40" aria-hidden="true">
                  <path d="M5 16V24M21 8V32M38 4V36M55 11V29M71 17V23" />
                </svg>
              </>
            )}
          </div>
        </div>
        <div className="baris tengah">
          <button type="button" className="tombol kedua" onClick={onGanti} disabled={mengocok}>
            Ganti kata
          </button>
          <button type="button" className="tombol" onClick={onMulai} disabled={mengocok}>
            Mulai siap-siap
          </button>
        </div>
      </section>
    </main>
  )
}
