import { useEffect } from 'react'
import { Judul } from '../components/Judul'
import { Maskot } from '../components/Maskot'
import { Waktu } from '../components/Waktu'
import type { Topik } from '../data/topik'
import { useLayarNyala } from '../hooks/useLayarNyala'
import { useTimer } from '../hooks/useTimer'
import { bunyikan } from '../utils/suara'

const TAMBAHAN = 60_000 // Setelah waktu habis, latihan ditutup otomatis dalam 1 menit.

export type StatusRekam = 'merekam' | 'mati' | 'ditolak'

type Props = {
  topik: Topik
  menit: number
  poin: string
  status: StatusRekam
  onSelesai: () => void
}

export function Bicara({ topik, menit, poin, status, onSelesai }: Props) {
  const total = menit * 60
  const sisa = useTimer(total, bunyikan)
  const habis = sisa === 0
  useLayarNyala()

  useEffect(() => {
    if (!habis) return
    const id = setTimeout(onSelesai, TAMBAHAN)
    return () => clearTimeout(id)
  }, [habis, onSelesai])

  return (
    <main className="dua-kolom">
      <section className="kolom-maskot">
        <Maskot ekspresi="dengar" kata="Aku dengerin, kok." />
      </section>
      <section className="kolom-isi sempit">
        <Judul>{topik.teks}</Judul>
        <Waktu sisa={sisa} total={total} label="Sisa waktu bicara" />
        <p className="kabar" role="status">
          {habis && 'Waktunya habis. Rampungkan kalimatmu, lalu klik Selesai ngomong.'}
        </p>
        {poin.trim() && (
          <div className="catatan">
            <p className="nama-kategori">Poin utamamu</p>
            <p>{poin}</p>
          </div>
        )}
        <div className="baris">
          <p className="status-rekam">
            {status === 'merekam' && (
              <>
                <span className="titik" aria-hidden="true" />
                Sedang merekam
              </>
            )}
            {status === 'ditolak' && 'Mikrofon tidak bisa dipakai, jadi kali ini tanpa rekaman.'}
          </p>
          <button type="button" className="tombol" onClick={onSelesai}>
            Selesai ngomong
          </button>
        </div>
      </section>
    </main>
  )
}
