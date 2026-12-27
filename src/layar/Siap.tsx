import { useState } from 'react'
import { Judul } from '../components/Judul'
import { Waktu } from '../components/Waktu'
import { PESAN_IZIN } from '../data/isi'
import type { Topik } from '../data/topik'
import type { HasilIzin } from '../hooks/useRekam'
import { useTimer } from '../hooks/useTimer'
import { bunyikan } from '../utils/suara'

type Props = {
  topik: Topik
  menit: number
  poin: string
  fokus: string | null
  rekam: boolean
  onPoin: (teks: string) => void
  onRekam: (nyala: boolean) => void
  onCobaIzin: () => Promise<HasilIzin>
  onSiap: () => Promise<void>
}

export function Siap({ topik, menit, poin, fokus, rekam, onPoin, onRekam, onCobaIzin, onSiap }: Props) {
  const total = menit * 60
  const sisa = useTimer(total, bunyikan)
  const [menunggu, setMenunggu] = useState(false)

  const [izin, setIzin] = useState<HasilIzin | null>(null)

  const ubahRekam = async (nyala: boolean) => {
    onRekam(nyala)
    setIzin(null)
    if (!nyala) return
    const hasil = await onCobaIzin()
    setIzin(hasil)
    if (hasil !== 'ok') onRekam(false)
  }

  const klikSiap = () => {
    setMenunggu(true)
    void onSiap()
  }

  return (
    <main className="dua-kolom">
      <section className="kolom-kartu-kecil">
        <div className="kartu-topik">
          <p className="nama-kategori">{topik.kategori}</p>
          <p className="teks-topik">{topik.teks}</p>
        </div>
      </section>
      <section className="kolom-isi sempit">
        <div className="judul-kecil">
          <Judul>Siap-siap dulu, santai</Judul>
        </div>
        <Waktu sisa={sisa} total={total} label="Sisa waktu siap-siap" />
        <p className="kabar" role="status">
          {sisa === 0 && 'Waktu siap-siap habis. Klik tombolnya kalau kamu sudah siap.'}
        </p>
        {fokus && (
          <div className="fokus">
            <p className="nama-kategori">Fokusmu kali ini</p>
            <p>{fokus}</p>
          </div>
        )}
        <div className="isian">
          <label htmlFor="poin">Poin utama yang mau kamu sampaikan</label>
          <textarea
            id="poin"
            rows={3}
            maxLength={300}
            value={poin}
            onChange={(e) => onPoin(e.target.value)}
            placeholder="Contoh: Menurutku ini wajar, asal..."
          />
        </div>
        <div className="baris">
          <label className="saklar">
            <input type="checkbox" checked={rekam} onChange={(e) => void ubahRekam(e.target.checked)} />
            Rekam suaraku
          </label>
          <button type="button" className="tombol" onClick={klikSiap} disabled={menunggu}>
            {menunggu && rekam ? 'Izinkan mikrofon dulu, ya' : 'Aku siap ngomong'}
          </button>
        </div>
        <p className="kabar" role="status">
          {izin && izin !== 'ok' && PESAN_IZIN[izin]}
        </p>
      </section>
    </main>
  )
}
