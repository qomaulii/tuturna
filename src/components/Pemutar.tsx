import { useEffect, useRef, useState } from 'react'
import type { Rekaman } from '../hooks/useRekam'
import { formatWaktu } from '../utils/waktu'

const JUMLAH_BATANG = 36

/** Baca keras pelannya suara untuk digambar sebagai gelombang. */
async function bacaGelombang(blob: Blob): Promise<number[]> {
  // Konteks offline hanya membaca data, tanpa memakai speaker, jadi tidak mengganggu pemutaran.
  const konteks = new OfflineAudioContext(1, 1, 44_100)
  const data = (await konteks.decodeAudioData(await blob.arrayBuffer())).getChannelData(0)
  const ukuran = Math.max(1, Math.floor(data.length / JUMLAH_BATANG))
  const puncak = Array.from({ length: JUMLAH_BATANG }, (_, i) => {
    let maks = 0
    for (let j = i * ukuran; j < (i + 1) * ukuran; j += 16) maks = Math.max(maks, Math.abs(data[j] ?? 0))
    return maks
  })
  const tertinggi = Math.max(...puncak, 0.01)
  return puncak.map((p) => p / tertinggi)
}

type Props = { rekaman: Rekaman; topik: string }

export function Pemutar({ rekaman, topik }: Props) {
  const audio = useRef<HTMLAudioElement>(null)
  const [main, setMain] = useState(false)
  const [posisi, setPosisi] = useState(0)
  const [gelombang, setGelombang] = useState<number[]>(() => Array(JUMLAH_BATANG).fill(0.3))

  useEffect(() => {
    let aktif = true
    bacaGelombang(rekaman.blob)
      .then((g) => aktif && setGelombang(g))
      .catch(() => {}) // Gelombang hanya hiasan, rekaman tetap bisa diputar.
    return () => {
      aktif = false
    }
  }, [rekaman])

  const tekan = () => {
    if (main) audio.current?.pause()
    else void audio.current?.play()
  }
  const slug = topik.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const ekstensi = rekaman.blob.type.includes('mp4') ? 'm4a' : 'webm'

  return (
    <section className="pemutar" aria-label="Rekaman suaramu">
      <audio
        ref={audio}
        src={rekaman.url}
        onPlay={() => setMain(true)}
        onPause={() => setMain(false)}
        onEnded={() => {
          setMain(false)
          setPosisi(0)
        }}
        onTimeUpdate={(e) => setPosisi(e.currentTarget.currentTime)}
      />
      <div className="pemutar-baris">
        <button type="button" className="tombol-putar" onClick={tekan} aria-label={main ? 'Jeda rekaman' : 'Putar rekaman'}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
            {main ? <path d="M7 5V19M17 5V19" strokeWidth="5" strokeLinecap="round" /> : <path d="M6 4L20 12L6 20Z" />}
          </svg>
        </button>
        <div className="gelombang" aria-hidden="true">
          {gelombang.map((g, i) => (
            <span
              key={i}
              className={i / JUMLAH_BATANG < posisi / rekaman.detik ? 'lewat' : undefined}
              style={{ height: `${10 + g * 90}%` }}
            />
          ))}
        </div>
        <span className="lama">{formatWaktu(Math.round(main || posisi ? posisi : rekaman.detik))}</span>
        <a className="tombol kedua" href={rekaman.url} download={`tuturna-${slug}.${ekstensi}`}>
          Download
        </a>
      </div>
      <p>Rekaman hilang kalau kamu pindah dari layar ini. Download dulu kalau mau disimpan.</p>
    </section>
  )
}
