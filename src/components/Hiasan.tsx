// Hiasan latar: pita gelombang, untaian balon bicara, kilau, dan gelombang suara.
// Semuanya hanya dekorasi, jadi disembunyikan dari pembaca layar.

const BALON = [
  { x: 40, y: 27, warna: 'var(--burgundy)', isi: 'titik' },
  { x: 128, y: 40, warna: 'var(--lavender)', isi: 'tanya' },
  { x: 216, y: 47, warna: 'var(--pink-tua)', isi: 'suara' },
  { x: 304, y: 47, warna: 'var(--plum)', isi: 'seru' },
  { x: 392, y: 40, warna: 'var(--lavender)', isi: 'titik' },
  { x: 480, y: 27, warna: 'var(--burgundy)', isi: 'suara' },
]

const ISI: Record<string, string> = {
  titik: 'M-11 0V.1M0 0V.1M11 0V.1',
  tanya: 'M-5 -5C-5 -11 6 -11 6 -4C6 0 0 0 0 4M0 10V10.1',
  suara: 'M-12 -2V2M-4 -8V8M4 -5V5M12 -2V2',
  seru: 'M0 -9V2M0 9V9.1',
}

function Kilau({ kelas }: { kelas: string }) {
  return (
    <svg className={`hias ${kelas}`} viewBox="0 0 40 40">
      <path d="M20 1C22 14 26 18 39 20C26 22 22 26 20 39C18 26 14 22 1 20C14 18 18 14 20 1Z" />
    </svg>
  )
}

function Suara({ kelas }: { kelas: string }) {
  return (
    <svg className={`hias garis ${kelas}`} viewBox="0 0 90 50">
      <path d="M6 20V30M19 10V40M32 17V33M45 5V45M58 14V36M71 20V30M84 23V27" />
    </svg>
  )
}

export function Hiasan() {
  return (
    <div className="hiasan" aria-hidden="true">
      <svg className="lantai" viewBox="0 0 1280 190" preserveAspectRatio="none">
        <path d="M0 46C260 -10 520 10 760 34S1140 40 1280 8V190H0Z" />
      </svg>
      <svg className="pita" viewBox="0 0 1280 150" preserveAspectRatio="none">
        <path className="pita-belakang" d="M0 0H1280V112C1180 150 1080 146 960 122S740 104 620 128S380 156 250 130S70 108 0 132Z" />
        <path className="pita-depan" d="M0 0H1280V96C1170 128 1070 130 950 108S730 92 610 112S370 138 240 114S80 94 0 112Z" />
      </svg>
      <svg className="untaian" viewBox="0 0 520 96">
        <path className="tali" d="M0 2C120 40 400 40 520 2" />
        {BALON.map((b) => (
          <g key={b.x} transform={`translate(${b.x} ${b.y})`}>
            <path className="tali" d="M0 -18V-6" />
            <path
              d="M-18 -8H18A9 9 0 0 1 27 1V19A9 9 0 0 1 18 28H2L-9 38V28H-18A9 9 0 0 1 -27 19V1A9 9 0 0 1 -18 -8Z"
              fill={b.warna}
            />
            <path
              className="isi-balon"
              transform="translate(0 10)"
              d={ISI[b.isi]}
              stroke={b.warna === 'var(--burgundy)' || b.warna === 'var(--plum)' ? 'var(--terang)' : 'var(--burgundy)'}
            />
          </g>
        ))}
      </svg>
      <Kilau kelas="k1" />
      <Kilau kelas="k2" />
      <Kilau kelas="k3" />
      <Kilau kelas="k4" />
      <Suara kelas="s1" />
      <Suara kelas="s2" />
    </div>
  )
}
