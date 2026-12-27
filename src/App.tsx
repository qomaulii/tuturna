import { useCallback, useEffect, useRef, useState } from 'react'
import { Hiasan } from './components/Hiasan'
import { IzinRekam } from './components/IzinRekam'
import { Logo } from './components/Logo'
import { DURASI } from './data/isi'
import { topikDari, type IdKategori, type Topik } from './data/topik'
import { useRekam } from './hooks/useRekam'
import { Bicara, type StatusRekam } from './layar/Bicara'
import { Hitungan } from './layar/Hitungan'
import { Kartu } from './layar/Kartu'
import { Pilih } from './layar/Pilih'
import { Selesai } from './layar/Selesai'
import { Siap } from './layar/Siap'
import { Tentang } from './layar/Tentang'
import { ambilAcak } from './utils/acak'
import { siapkanBunyi } from './utils/suara'

type Layar = 'tentang' | 'pilih' | 'kartu' | 'siap' | 'hitungan' | 'bicara' | 'selesai'

// Tujuan tombol Kembali dari tiap layar.
const SEBELUMNYA: Record<Layar, Layar> = {
  tentang: 'pilih',
  pilih: 'pilih',
  kartu: 'pilih',
  siap: 'kartu',
  hitungan: 'siap',
  bicara: 'siap',
  selesai: 'kartu',
}

// App menyimpan data yang dipakai bersama, lalu menampilkan satu layar pada satu waktu.
export default function App() {
  const [layar, setLayar] = useState<Layar>('pilih')
  const [kategori, setKategori] = useState<IdKategori>('mix')
  const [durasi, setDurasi] = useState(DURASI[0])
  const [topik, setTopik] = useState<Topik | null>(null)
  const [terbuka, setTerbuka] = useState<Topik | null>(null) // Kartu yang sudah selesai dikocok
  const [poin, setPoin] = useState('')
  const [fokus, setFokus] = useState<string | null>(null) // Tips dari checklist latihan sebelumnya
  const [mauRekam, setMauRekam] = useState(false)
  const [tanyaIzin, setTanyaIzin] = useState(false)
  const sudahDitanya = useRef(false)
  const [statusRekam, setStatusRekam] = useState<StatusRekam>('mati')
  const { hasil, minta, cobaIzin, mulai, berhenti, buang } = useRekam()
  const sudahMuncul = useRef(new Set<string>())
  const sesi = useRef(0) // Berubah tiap user mundur, untuk membatalkan izin mikrofon yang telat.

  /** Ambil topik yang belum muncul. Kalau semua sudah, mulai dari awal lagi. */
  const kocok = () => {
    const semua = topikDari(kategori)
    let sisa = semua.filter((t) => !sudahMuncul.current.has(t.teks))
    if (sisa.length === 0) {
      semua.forEach((t) => sudahMuncul.current.delete(t.teks))
      sisa = semua.filter((t) => t.teks !== topik?.teks)
    }
    const baru = ambilAcak(sisa)
    sudahMuncul.current.add(baru.teks)
    setTopik(baru)
    setPoin('')
    setFokus(null)
    setLayar('kartu')
  }

  const pindahMundur = useCallback(
    (tujuan: Layar) => {
      sesi.current++
      buang()
      setTanyaIzin(false)
      setLayar(tujuan)
    },
    [buang],
  )

  // Tombol back browser dan gestur back di HP mengikuti tombol Kembali.
  useEffect(() => {
    const diDalam = Boolean(history.state?.diDalam)
    if (layar !== 'pilih' && !diDalam) history.pushState({ diDalam: true }, '')
    if (layar === 'pilih' && diDalam) history.back()
    const mundur = () => {
      if (layar !== 'pilih') pindahMundur(SEBELUMNYA[layar])
    }
    window.addEventListener('popstate', mundur)
    return () => window.removeEventListener('popstate', mundur)
  }, [layar, pindahMundur])

  const mulaiSiap = () => {
    siapkanBunyi()
    buang()
    // Izin rekam ditanyakan sekali, sebelum timer pertama berjalan.
    if (sudahDitanya.current) setLayar('siap')
    else setTanyaIzin(true)
  }

  const jawabIzin = (rekam: boolean) => {
    sudahDitanya.current = true
    setMauRekam(rekam)
    setTanyaIzin(false)
    setLayar('siap')
  }

  const siapBicara = async () => {
    const sesiIni = sesi.current
    const diizinkan = mauRekam && (await minta()) === 'ok'
    if (sesiIni !== sesi.current) {
      buang()
      return
    }
    setStatusRekam(diizinkan ? 'merekam' : mauRekam ? 'ditolak' : 'mati')
    setLayar('hitungan')
  }

  const mulaiBicara = useCallback(() => {
    mulai()
    setLayar('bicara')
  }, [mulai])

  const selesaiBicara = useCallback(() => {
    berhenti()
    setLayar('selesai')
  }, [berhenti])

  const ulangTopik = (tips: string | null) => {
    setFokus(tips)
    mulaiSiap()
  }

  const gantiTopik = () => {
    buang()
    kocok()
  }

  const diPanggung = layar === 'hitungan' || layar === 'bicara'
  const tampilDurasi = layar === 'kartu' || layar === 'siap' || layar === 'bicara'

  return (
    <div className={diPanggung ? 'halaman panggung' : 'halaman'}>
      <header>
        <Logo onKlik={() => pindahMundur('pilih')} />
        {tampilDurasi && (
          <p className="durasi" aria-label={`${durasi.siap} menit siap-siap, ${durasi.bicara} menit ngomong`}>
            {durasi.siap}-{durasi.bicara}
          </p>
        )}
        {layar === 'pilih' && (
          <nav>
            <button type="button" className="tautan" onClick={() => setLayar('tentang')}>
              Tentang
            </button>
          </nav>
        )}
      </header>
      <Hiasan />
      <div className="isi">
        {layar !== 'pilih' && (
          <button type="button" className="kembali" onClick={() => pindahMundur(SEBELUMNYA[layar])}>
            <svg width="18" height="18" viewBox="0 0 22 22" aria-hidden="true">
              <path d="M13 4L6 11L13 18" />
            </svg>
            Kembali
          </button>
        )}
        {layar === 'tentang' && <Tentang />}
        {layar === 'pilih' && (
          <Pilih kategori={kategori} durasi={durasi} onKategori={setKategori} onDurasi={setDurasi} onKocok={kocok} />
        )}
        {topik && layar === 'kartu' && (
          <Kartu topik={topik} terbuka={terbuka} onTerbuka={setTerbuka} onGanti={kocok} onMulai={mulaiSiap} />
        )}
        {tanyaIzin && <IzinRekam onCoba={cobaIzin} onPilih={jawabIzin} onBatal={() => setTanyaIzin(false)} />}
        {topik && layar === 'siap' && (
          <Siap
            topik={topik}
            menit={durasi.siap}
            poin={poin}
            fokus={fokus}
            rekam={mauRekam}
            onPoin={setPoin}
            onRekam={setMauRekam}
            onCobaIzin={cobaIzin}
            onSiap={siapBicara}
          />
        )}
        {layar === 'hitungan' && <Hitungan onSelesai={mulaiBicara} />}
        {topik && layar === 'bicara' && (
          <Bicara topik={topik} menit={durasi.bicara} poin={poin} status={statusRekam} onSelesai={selesaiBicara} />
        )}
        {topik && layar === 'selesai' && (
          <Selesai topik={topik} rekaman={hasil} onUlang={ulangTopik} onGanti={gantiTopik} />
        )}
      </div>
    </div>
  )
}
