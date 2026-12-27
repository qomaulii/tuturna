import { useEffect, useRef, useState } from 'react'
import type { HasilIzin } from '../hooks/useRekam'
import { PESAN_IZIN } from '../data/isi'

type Props = {
  onCoba: () => Promise<HasilIzin>
  onPilih: (rekam: boolean) => void
  onBatal: () => void
}

/** Ditampilkan sebelum latihan pertama, supaya user tahu kapan mikrofon dipakai. */
export function IzinRekam({ onCoba, onPilih, onBatal }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [menunggu, setMenunggu] = useState(false)
  const [masalah, setMasalah] = useState<HasilIzin | null>(null)

  useEffect(() => {
    const d = dialog.current
    d?.showModal()
    return () => d?.close()
  }, [])

  const izinkan = async () => {
    setMenunggu(true)
    const hasil = await onCoba()
    setMenunggu(false)
    if (hasil === 'ok') onPilih(true)
    else setMasalah(hasil)
  }

  return (
    <dialog
      ref={dialog}
      className="izin"
      aria-labelledby="judul-izin"
      onCancel={(e) => {
        e.preventDefault()
        onBatal()
      }}
    >
      <svg className="ikon-mik" width="72" height="72" viewBox="0 0 72 72" aria-hidden="true">
        <circle cx="36" cy="36" r="36" />
        <rect x="27" y="14" width="18" height="28" rx="9" />
        <path d="M20 34C20 54 52 54 52 34M36 50V58M28 58H44" />
      </svg>
      <h2 id="judul-izin">Boleh rekam suaramu?</h2>
      <p role="status">
        {menunggu
          ? 'Kalau browser bertanya, pilih "Izinkan" atau "Allow".'
          : masalah && masalah !== 'ok'
            ? PESAN_IZIN[masalah]
            : 'Supaya kamu bisa dengar ulang omonganmu. Rekamannya cuma ada di browsermu dan tidak dikirim ke mana pun.'}
      </p>
      <div className="izin-tombol">
        <button type="button" className="tombol" onClick={izinkan} disabled={menunggu}>
          {menunggu ? 'Menunggu izin...' : masalah ? 'Coba lagi' : 'Boleh, rekam'}
        </button>
        <button type="button" className="tombol kedua" onClick={() => onPilih(false)}>
          Tanpa rekaman
        </button>
      </div>
    </dialog>
  )
}
