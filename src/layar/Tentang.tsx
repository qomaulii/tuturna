import { Judul } from '../components/Judul'
import { Maskot } from '../components/Maskot'

const LANGKAH = [
  { judul: 'Kocok kartu', isi: 'Pilih kategori dan waktu latihan, lalu dapatkan satu topik.' },
  { judul: 'Siap-siap', isi: 'Pikirkan apa yang mau kamu sampaikan sebelum waktunya habis.' },
  { judul: 'Ngomong', isi: 'Bicara sampai waktu selesai. Boleh sambil direkam.' },
  { judul: 'Dengar ulang', isi: 'Putar rekamanmu dan cek sendiri apa yang bisa lebih baik.' },
]

export function Tentang({ onMulai }: { onMulai: () => void }) {
  return (
    <main className="dua-kolom">
      <section className="kolom-maskot">
        <Judul>Apa itu TUTURNA?</Judul>
        <Maskot ekspresi="senyum" kata="Salam kenal!" />
      </section>
      <section className="kolom-isi sempit">
        <p className="pembuka">
          Tempat latihan bicara yang santai. TUTURNA menyediakan topik, timer, dan perekam suara. Kamu tinggal ngomong.
        </p>
        <ol className="langkah">
          {LANGKAH.map((l) => (
            <li key={l.judul}>
              <h2>{l.judul}</h2>
              <p>{l.isi}</p>
            </li>
          ))}
        </ol>
        <div className="catatan">
          <p className="nama-kategori">Suaramu tetap punyamu</p>
          <p>Rekaman hanya ada di browsermu, tidak dikirim ke server, dan hilang saat kamu pindah layar. Tidak perlu login juga.</p>
        </div>
        <div className="baris kanan">
          <button type="button" className="tombol" onClick={onMulai}>
            Mulai latihan
          </button>
        </div>
      </section>
    </main>
  )
}
