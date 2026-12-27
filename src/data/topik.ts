// Semua kategori dan topik TUTURNA ada di file ini.
// Mau menambah topik? Tambahkan satu baris teks di dalam daftar `topik`.
// Topik baru otomatis ikut muncul di kategori Mix.

export type IdKategori =
  | 'mix'
  | 'istilah'
  | 'kos'
  | 'keranjang'
  | 'overthinking'
  | 'nostalgia'
  | 'kejadian'
  | 'canggih'

export type Kategori = { id: IdKategori; nama: string; topik: string[] }
export type Topik = { teks: string; kategori: string }

const KATEGORI_BIASA: Kategori[] = [
  {
    id: 'istilah',
    nama: 'Istilah Anak Sekarang',
    topik: [
      'FOMO',
      'Healing',
      'Flexing',
      'Ghosting',
      'Oversharing',
      'Phubbing',
      'Hustle culture',
      'People pleaser',
      'Work-life balance',
      'Quarter-life crisis',
      'Cancel culture',
      'Sandwich generation',
      'Doom scrolling',
    ],
  },
  {
    id: 'kos',
    nama: 'Anak Kos Core',
    topik: [
      'Bertahan hidup di tanggal tua',
      'Pertama kali jauh dari orang tua',
      'Kangen rumah tapi gengsi bilang',
      'Teman sekamar yang susah diajak bersih-bersih',
      'Uang bulanan habis sebelum waktunya',
      'Masak sendiri belum tentu lebih hemat',
      'Makan sendirian di tempat umum itu biasa saja',
      'Pulang kampung tapi rasanya sudah beda',
    ],
  },
  {
    id: 'keranjang',
    nama: 'Isi Keranjang',
    topik: [
      'Self-reward yang jadi alasan boros',
      'Paylater bikin belanja di luar kemampuan',
      'Thrifting karena hemat atau ikut tren',
      'Checkout tengah malam, menyesal besok pagi',
      'Beli barang karena viral di TikTok',
      'Diskon tanggal kembar belum tentu murah',
      'Menambah belanjaan demi gratis ongkir',
      'Punya sedikit barang bikin hidup lebih tenang',
    ],
  },
  {
    id: 'overthinking',
    nama: 'Overthinking Jam 2 Pagi',
    topik: [
      'Takut masa depan tidak sesuai rencana',
      'Takut gagal sampai tidak berani mulai',
      'Keinginan orang tua atau keinginan sendiri',
      'Membandingkan diri dengan teman yang sudah sukses',
      'Merasa salah pilih jurusan',
      'Ternyata jadi dewasa tidak seseru itu',
      'Keputusan yang ingin diulang',
      'Zona nyaman tidak selalu buruk',
    ],
  },
  {
    id: 'nostalgia',
    nama: 'Nostalgia Dikit',
    topik: [
      'Main ke warnet sepulang sekolah',
      'Petak umpet sampai magrib',
      'Bangun pagi demi kartun hari Minggu',
      'Jajan di depan gerbang SD',
      'SMS disingkat demi hemat pulsa',
      'Titip surat cinta lewat teman',
      'Sahabat kecil yang sekarang jadi asing',
      'Mudik ke rumah nenek',
    ],
  },
  {
    id: 'kejadian',
    nama: 'Pernah Kejadian Nih',
    topik: [
      'Sumpah Pemuda',
      'Proklamasi 1945',
      'Letusan Tambora',
      'Letusan Krakatau',
      'Konferensi Asia Afrika',
      'Asian Games 1962',
      'Jalur Rempah',
      'Perjuangan Kartini',
    ],
  },
  {
    id: 'canggih',
    nama: 'Dunia Makin Canggih',
    topik: [
      'AI menggantikan pekerjaan manusia',
      'Mengerjakan tugas pakai AI',
      'Data pribadi yang bocor',
      'Penipuan lewat link WhatsApp',
      'Hoaks di grup keluarga',
      'FYP bikin kita susah lihat pendapat yang berbeda',
      'Jejak digital yang susah hilang',
      'Anak kecil yang sudah kenal gadget',
    ],
  },
]

export const KATEGORI: Kategori[] = [
  { id: 'mix', nama: 'Mix', topik: KATEGORI_BIASA.flatMap((k) => k.topik) },
  ...KATEGORI_BIASA,
]

/** Daftar topik sebuah kategori. Untuk Mix, nama kategori aslinya tetap ikut. */
export function topikDari(id: IdKategori): Topik[] {
  const sumber = id === 'mix' ? KATEGORI_BIASA : KATEGORI_BIASA.filter((k) => k.id === id)
  return sumber.flatMap((k) => k.topik.map((teks) => ({ teks, kategori: k.nama })))
}
