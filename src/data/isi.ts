// Pilihan durasi, ucapan hangat, dan pertanyaan checklist.

export type Durasi = { siap: number; bicara: number } // dalam menit

export const DURASI: Durasi[] = [
  { siap: 1, bicara: 1 },
  { siap: 2, bicara: 2 },
  { siap: 3, bicara: 2 },
]

export const PESAN_IZIN = {
  ditolak:
    'Mikrofon masih diblokir. Klik ikon di sebelah kiri alamat web, izinkan Mikrofon, lalu coba lagi.',
  'tidak-ada': 'Mikrofon tidak ditemukan. Cek apakah mikrofonmu terpasang dan tidak dipakai aplikasi lain.',
  'tidak-didukung': 'Browser ini tidak bisa merekam. Coba buka lewat Chrome, Edge, atau Safari.',
}

// Puji usahanya, jangan menilai hasilnya: TUTURNA tidak tahu isi omongan user.
export const UCAPAN = [
  'Yay, kamu berhasil ngomong sampai selesai!',
  'Satu latihan selesai. Pelan-pelan juga tetap maju.',
  'You showed up and spoke up. That counts!',
  'Kamu sudah berani mulai, dan itu bagian tersulitnya.',
  'Selesai! Suaramu layak didengar.',
  'Satu langkah lebih berani dari kemarin.',
  'Nice, kamu nggak kabur dari topiknya!',
  'Hore, satu topik sudah kamu taklukkan!',
  'Good job! Latihan kecil hari ini tetap berarti.',
  'Kamu meluangkan waktu buat latihan. Keren!',
]

export const CHECKLIST = [
  {
    tanya: 'Apakah poin utamaku tersampaikan dengan jelas?',
    tips: 'Coba sebut poin utamamu di kalimat pertama.',
  },
  {
    tanya: 'Apakah aku memberi alasan atau contoh?',
    tips: 'Coba tambahkan satu kalimat yang dimulai dengan "misalnya...".',
  },
  {
    tanya: 'Apakah omonganku tetap nyambung dengan topik?',
    tips: 'Coba tutup dengan kalimat yang menyebut topiknya lagi.',
  },
]
