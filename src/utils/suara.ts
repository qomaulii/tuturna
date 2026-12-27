// Bunyi pendek tanda waktu habis, dibuat langsung oleh browser tanpa file audio.
let konteks: AudioContext | null = null

/** Panggil dari dalam klik user, karena browser memblokir suara sebelum ada klik. */
export function siapkanBunyi() {
  try {
    konteks ??= new AudioContext()
    void konteks.resume()
  } catch {
    konteks = null // Tanda visual tetap muncul walau bunyi tidak tersedia.
  }
}

export function bunyikan() {
  if (!konteks) return
  const awal = konteks.currentTime
  for (const [i, nada] of [660, 880].entries()) {
    const mulai = awal + i * 0.22
    const osilator = konteks.createOscillator()
    const volume = konteks.createGain()
    osilator.frequency.value = nada
    volume.gain.setValueAtTime(0.0001, mulai)
    volume.gain.exponentialRampToValueAtTime(0.25, mulai + 0.02)
    volume.gain.exponentialRampToValueAtTime(0.0001, mulai + 0.35)
    osilator.connect(volume).connect(konteks.destination)
    osilator.start(mulai)
    osilator.stop(mulai + 0.4)
  }
}
