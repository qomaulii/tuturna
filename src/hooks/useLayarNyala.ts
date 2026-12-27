import { useEffect } from 'react'

/** Cegah layar HP mati sendiri, karena rekaman bisa ikut terputus saat layar terkunci. */
export function useLayarNyala() {
  useEffect(() => {
    let aktif = true
    let kunci: WakeLockSentinel | null = null

    const minta = async () => {
      if (!('wakeLock' in navigator) || document.visibilityState !== 'visible') return
      try {
        const baru = await navigator.wakeLock.request('screen')
        if (aktif) kunci = baru
        else void baru.release()
      } catch {
        // Ditolak saat mode hemat baterai. Latihan tetap berjalan seperti biasa.
      }
    }

    // Browser melepas kunci saat user pindah tab, jadi minta lagi saat kembali.
    void minta()
    document.addEventListener('visibilitychange', minta)
    return () => {
      aktif = false
      document.removeEventListener('visibilitychange', minta)
      void kunci?.release()
    }
  }, [])
}
