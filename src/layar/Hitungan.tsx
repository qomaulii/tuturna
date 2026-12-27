import { Judul } from '../components/Judul'
import { useTimer } from '../hooks/useTimer'

export function Hitungan({ onSelesai }: { onSelesai: () => void }) {
  const sisa = useTimer(3, onSelesai)
  return (
    <main className="hitungan">
      <Judul>Tarik napas dulu</Judul>
      <p className="angka" role="timer" aria-live="assertive">
        {Math.max(1, sisa)}
      </p>
    </main>
  )
}
