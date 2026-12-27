/** Ambil satu isi daftar secara acak. */
export function ambilAcak<T>(daftar: T[]): T {
  return daftar[Math.floor(Math.random() * daftar.length)]
}
