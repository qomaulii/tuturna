import { IlustrasiKategori } from '../components/IlustrasiKategori'
import { Judul } from '../components/Judul'
import { Maskot } from '../components/Maskot'
import { DURASI, type Durasi } from '../data/isi'
import { KATEGORI, type IdKategori } from '../data/topik'

type Props = {
  kategori: IdKategori
  durasi: Durasi
  onKategori: (id: IdKategori) => void
  onDurasi: (d: Durasi) => void
  onKocok: () => void
}

export function Pilih({ kategori, durasi, onKategori, onDurasi, onKocok }: Props) {
  return (
    <main className="dua-kolom layar-pilih">
      <section className="kolom-maskot">
        <Judul>Mau bicara tentang apa hari ini?</Judul>
        <Maskot ekspresi="sapa" kata="Bingung? Pilih Mix aja." />
      </section>
      <section className="kolom-isi">
        <div className="tumpukan" role="group" aria-label="Kategori">
          {KATEGORI.map((k) => (
            <div key={k.id} className={`dek dek-${k.id}`}>
              <button type="button" aria-pressed={k.id === kategori} onClick={() => onKategori(k.id)}>
                <span>{k.nama}</span>
                <IlustrasiKategori id={k.id} />
              </button>
              {k.id === kategori && (
                <svg className="centang" width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
                  <circle cx="20" cy="20" r="18" />
                  <path d="M12 21L18 27L28 14" />
                </svg>
              )}
            </div>
          ))}
        </div>
        <div className="baris">
          <div className="waktu-latihan">
            <p>
              <strong>{durasi.siap} menit</strong> siap-siap, <strong>{durasi.bicara} menit</strong> ngomong
            </p>
            <div className="pilihan-durasi" role="group" aria-label="Waktu latihan">
              {DURASI.map((d) => (
                <button
                  key={`${d.siap}-${d.bicara}`}
                  type="button"
                  aria-pressed={d === durasi}
                  aria-label={`${d.siap} menit siap-siap, ${d.bicara} menit ngomong`}
                  onClick={() => onDurasi(d)}
                >
                  {d.siap}-{d.bicara}
                </button>
              ))}
            </div>
          </div>
          <button type="button" className="tombol" onClick={onKocok}>
            Kocok kartu
          </button>
        </div>
      </section>
    </main>
  )
}
