import { formatWaktu } from '../utils/waktu'

type Props = { sisa: number; total: number; label: string }

export function Waktu({ sisa, total, label }: Props) {
  return (
    <div className={sisa === 0 ? 'waktu habis' : 'waktu'} role="timer" aria-label={label}>
      <p>{formatWaktu(sisa)}</p>
      <div className="batang" aria-hidden="true">
        <div style={{ width: `${(sisa / total) * 100}%` }} />
      </div>
    </div>
  )
}
