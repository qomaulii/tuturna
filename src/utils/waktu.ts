/** 161 detik menjadi "02:41". */
export function formatWaktu(detik: number): string {
  const menit = Math.floor(detik / 60)
  return `${String(menit).padStart(2, '0')}:${String(detik % 60).padStart(2, '0')}`
}
