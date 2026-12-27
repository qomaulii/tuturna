import { useEffect, useRef, type ReactNode } from 'react'

/** Judul layar. Fokus pindah ke sini tiap ganti layar, supaya pembaca layar ikut. */
export function Judul({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    window.scrollTo(0, 0)
    ref.current?.focus({ preventScroll: true })
  }, [])
  return (
    <h1 ref={ref} tabIndex={-1}>
      {children}
    </h1>
  )
}
