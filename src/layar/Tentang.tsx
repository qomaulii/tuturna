import { Judul } from '../components/Judul'
import { Maskot } from '../components/Maskot'

const LANGKAH = [
  {
    judul: 'Kocok kartu',
    isi: 'Pilih kategori yang kamu suka dan tentukan waktu latihannya, lalu kocok kartu untuk mendapat satu topik.',
  },
  {
    judul: 'Siap-siap',
    isi: 'Pakai waktu persiapan untuk memikirkan apa yang mau kamu sampaikan. Kamu juga bisa mencatat poin utamanya.',
  },
  {
    judul: 'Ngomong',
    isi: 'Bicaralah tentang topik itu sampai waktunya habis. Kalau mau, suaramu bisa direkam sambil kamu bicara.',
  },
  {
    judul: 'Dengar ulang',
    isi: 'Putar lagi rekamanmu, lalu jawab tiga pertanyaan singkat untuk tahu apa yang bisa diperbaiki di latihan berikutnya.',
  },
]

export function Tentang() {
  return (
    <main className="dua-kolom">
      <section className="kolom-maskot">
        <Judul>Apa itu TUTURNA?</Judul>
        <Maskot ekspresi="senyum" kata="Salam kenal!" />
      </section>
      <section className="kolom-isi sempit">
        <p className="pembuka">
          TUTURNA adalah tempat latihan bicara yang santai, supaya kamu makin terbiasa menyampaikan isi pikiranmu
          dengan jelas. Di sini sudah ada topik, timer, dan perekam suara yang bisa langsung kamu pakai.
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
          <p>
            Rekamanmu hanya tersimpan sementara di browser dan tidak pernah dikirim ke server mana pun. Begitu kamu
            pindah layar, rekamannya terhapus, jadi unduh dulu kalau kamu mau menyimpannya.
          </p>
        </div>
      </section>
    </main>
  )
}
