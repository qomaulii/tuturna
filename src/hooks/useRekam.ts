import { useCallback, useEffect, useRef, useState } from 'react'

export type HasilIzin = 'ok' | 'ditolak' | 'tidak-ada' | 'tidak-didukung'
export type Rekaman = { url: string; blob: Blob; detik: number }

// Safari merekam mp4, Chrome dan Firefox merekam webm.
const FORMAT = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm']

// Peredam bising dan gema bawaan browser dibuat untuk telepon. Di rekaman, keduanya sering
// menganggap suara pelan sebagai bising lalu memotongnya, jadi hasilnya putus-putus.
const SUARA: MediaTrackConstraints = {
  echoCancellation: false,
  noiseSuppression: false,
  autoGainControl: true, // Suara pelan tetap dikeraskan.
}

/** Rekaman hanya disimpan di memori browser dan tidak pernah dikirim ke server. */
export function useRekam() {
  const [hasil, setHasil] = useState<Rekaman | null>(null)
  const aliran = useRef<MediaStream | null>(null)
  const perekam = useRef<MediaRecorder | null>(null)
  const urlLama = useRef<string | null>(null)

  const lepasMikrofon = useCallback(() => {
    aliran.current?.getTracks().forEach((t) => t.stop())
    aliran.current = null
  }, [])

  const buang = useCallback(() => {
    if (perekam.current) {
      perekam.current.onstop = null
      if (perekam.current.state !== 'inactive') perekam.current.stop()
      perekam.current = null
    }
    lepasMikrofon()
    if (urlLama.current) URL.revokeObjectURL(urlLama.current)
    urlLama.current = null
    setHasil(null)
  }, [lepasMikrofon])

  /** Nyalakan mikrofon. Browser menampilkan permintaan izin kalau user belum pernah menjawab. */
  const minta = useCallback(async (): Promise<HasilIzin> => {
    buang()
    if (!navigator.mediaDevices || !('MediaRecorder' in window)) return 'tidak-didukung'
    try {
      aliran.current = await navigator.mediaDevices.getUserMedia({ audio: SUARA })
      return 'ok'
    } catch (e) {
      return e instanceof DOMException && e.name === 'NotAllowedError' ? 'ditolak' : 'tidak-ada'
    }
  }, [buang])

  /** Cek izin saja, lalu langsung matikan lagi supaya mikrofon tidak menyala saat siap-siap. */
  const cobaIzin = useCallback(async () => {
    const izin = await minta()
    lepasMikrofon()
    return izin
  }, [minta, lepasMikrofon])

  const mulai = useCallback(() => {
    if (!aliran.current) return
    const mimeType = FORMAT.find((f) => MediaRecorder.isTypeSupported(f))
    const alat = new MediaRecorder(aliran.current, { mimeType, audioBitsPerSecond: 128_000 })
    const potongan: Blob[] = []
    const awal = Date.now()
    alat.ondataavailable = (e) => potongan.push(e.data)
    alat.onstop = () => {
      const blob = new Blob(potongan, { type: alat.mimeType })
      urlLama.current = URL.createObjectURL(blob)
      setHasil({ blob, url: urlLama.current, detik: (Date.now() - awal) / 1000 })
      perekam.current = null
      lepasMikrofon()
    }
    perekam.current = alat
    alat.start()
  }, [lepasMikrofon])

  const berhenti = useCallback(() => {
    if (perekam.current && perekam.current.state !== 'inactive') perekam.current.stop()
  }, [])

  useEffect(() => buang, [buang])

  return { hasil, minta, cobaIzin, mulai, berhenti, buang }
}
