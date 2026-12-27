import { useState } from 'react'
import { Judul } from '../components/Judul'
import { Maskot } from '../components/Maskot'
import { Pemutar } from '../components/Pemutar'
import { CHECKLIST, UCAPAN } from '../data/isi'
import type { Topik } from '../data/topik'
import type { Rekaman } from '../hooks/useRekam'
import { ambilAcak } from '../utils/acak'

type Props = { topik: Topik; rekaman: Rekaman | null; onUlang: (fokus: string | null) => void; onGanti: () => void }

export function Selesai({ topik, rekaman, onUlang, onGanti }: Props) {
  const [ucapan] = useState(() => ambilAcak(UCAPAN))
  const [jawaban, setJawaban] = useState<(boolean | null)[]>(() => CHECKLIST.map(() => null))

  const jawab = (nomor: number, nilai: boolean) =>
    setJawaban((lama) => lama.map((j, i) => (i === nomor ? nilai : j)))

  // Cukup satu tips untuk latihan berikutnya, supaya user tidak kewalahan.
  const fokus = CHECKLIST.find((_, i) => jawaban[i] === false)?.tips ?? null

  return (
    <main className="dua-kolom">
      <section className="kolom-maskot">
        <Judul>{ucapan}</Judul>
        <Maskot ekspresi="senyum" />
      </section>
      <section className="kolom-isi sempit">
        {rekaman && <Pemutar rekaman={rekaman} topik={topik.teks} />}
        <div>
          <h2>Cek omonganmu sendiri</h2>
          {CHECKLIST.map(({ tanya, tips }, i) => (
            <div key={tanya} className="cek">
              <p>{tanya}</p>
              <div role="group" aria-label={tanya}>
                <button type="button" aria-pressed={jawaban[i] === true} onClick={() => jawab(i, true)}>
                  Sudah
                </button>
                <button type="button" aria-pressed={jawaban[i] === false} onClick={() => jawab(i, false)}>
                  Belum
                </button>
              </div>
              {jawaban[i] === false && <p className="tips">{tips}</p>}
            </div>
          ))}
        </div>
        <div className="baris kanan">
          <button type="button" className="tombol kedua" onClick={onGanti}>
            Ganti topik
          </button>
          <button type="button" className="tombol" onClick={() => onUlang(fokus)}>
            Coba lagi topik ini
          </button>
        </div>
      </section>
    </main>
  )
}
