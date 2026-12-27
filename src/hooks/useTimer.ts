import { useEffect, useRef, useState } from 'react'

/**
 * Hitung mundur dalam detik. Sisa waktu dihitung dari jam, bukan dari jumlah
 * detak, supaya tetap tepat walau browser memperlambat tab yang tidak dilihat.
 */
export function useTimer(total: number, saatHabis?: () => void) {
  const [sisa, setSisa] = useState(total)
  const habisRef = useRef(saatHabis)

  useEffect(() => {
    habisRef.current = saatHabis
  })

  useEffect(() => {
    const selesai = Date.now() + total * 1000
    const id = setInterval(() => {
      const baru = Math.max(0, Math.ceil((selesai - Date.now()) / 1000))
      setSisa(baru)
      if (baru === 0) {
        clearInterval(id)
        habisRef.current?.()
      }
    }, 200)
    return () => clearInterval(id)
  }, [total])

  return sisa
}
