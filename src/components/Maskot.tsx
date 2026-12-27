import dengar from '../assets/maskot-dengar.webp'
import dengarDiam from '../assets/maskot-dengar-diam.webp'
import sapa from '../assets/maskot-sapa.webp'
import sapaDiam from '../assets/maskot-sapa-diam.webp'
import senyum from '../assets/maskot-senyum.webp'
import senyumDiam from '../assets/maskot-senyum-diam.webp'

const GAMBAR = {
  sapa: { gerak: sapa, diam: sapaDiam, lebar: 225, alt: 'Maskot TUTURNA melambaikan tangan' },
  dengar: { gerak: dengar, diam: dengarDiam, lebar: 251, alt: 'Maskot TUTURNA mendengarkan' },
  senyum: { gerak: senyum, diam: senyumDiam, lebar: 230, alt: 'Maskot TUTURNA tertawa senang' },
}

type Props = { ekspresi: keyof typeof GAMBAR; kata?: string }

export function Maskot({ ekspresi, kata }: Props) {
  const { gerak, diam, lebar, alt } = GAMBAR[ekspresi]
  return (
    <div className="maskot">
      {kata && <p className="balon">{kata}</p>}
      <picture>
        {/* Untuk user yang mematikan animasi di perangkatnya */}
        <source media="(prefers-reduced-motion: reduce)" srcSet={diam} />
        <img src={gerak} alt={alt} width={lebar} height={351} />
      </picture>
    </div>
  )
}
