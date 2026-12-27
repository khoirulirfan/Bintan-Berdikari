// Pembatas antarsection: tiga pita berwarna poster dengan garis jahitan
const bentuk = {
  zigzag: 'M0 16L120 30 240 16 360 30 480 16 600 30 720 16',
  ombak: 'M0 22C60 6 120 6 180 22S300 38 360 22 480 6 540 22 660 38 720 22',
  lengkung: 'M0 28Q45 0 90 28T180 28Q225 0 270 28T360 28Q405 0 450 28T540 28Q585 0 630 28T720 28',
  tangga: 'M0 14H90V28H180V14H270V28H360V14H450V28H540V14H630V28H720',
}

export function Pembatas({ jenis }: { jenis: keyof typeof bentuk }) {
  const d = bentuk[jenis]
  return (
    <svg viewBox="0 0 720 56" preserveAspectRatio="none" aria-hidden="true"
      className="relative z-10 block w-full h-14 -my-7 pointer-events-none" fill="none">
      <path d={d} stroke="#F2991F" strokeWidth="10" />
      <path d={d} stroke="#F2D24B" strokeWidth="10" transform="translate(0 8)" />
      <path d={d} stroke="#1D7F99" strokeWidth="10" transform="translate(0 17)" />
      <path d={d} stroke="#333" strokeWidth="1" strokeDasharray="8 6" transform="translate(0 12.5)" />
    </svg>
  )
}
