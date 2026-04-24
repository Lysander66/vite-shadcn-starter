/** 极简羽笔 logo 标志 — 对应 Muse（缪斯/创作灵感）*/

function QuillSvg({ className, stroke = 'currentColor' }: { className?: string; stroke?: string }) {
  return (
    <svg viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' className={className}>
      <path
        d='M 15 2 C 19 4, 18 11, 12 15 C 9 17, 5 17, 4 16 C 7 13, 10 9, 12 7 C 13 5, 14 3, 15 2 Z'
        stroke={stroke}
        strokeWidth='1.5'
        strokeLinejoin='round'
        fill='none'
      />
      <line x1='15' y1='2' x2='4' y2='16' stroke={stroke} strokeWidth='1.3' strokeLinecap='round' />
      <path d='M 4 16 C 2.5 17, 2.5 19, 4.5 19' stroke={stroke} strokeWidth='1.3' strokeLinecap='round' fill='none' />
    </svg>
  )
}

/** 用于首页 navbar 等场景，带圆形背景容器 */
export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <div style={{ width: size, height: size }} className='mf-logo-mark' aria-hidden='true'>
      <QuillSvg stroke='#1a1208' className='h-[64%] w-[64%]' />
    </div>
  )
}

/** 用于 sidebar 等场景，直接渲染 SVG */
export function LogoIcon({ className, stroke = '#f5f0e8' }: { className?: string; stroke?: string }) {
  return <QuillSvg className={className} stroke={stroke} aria-hidden='true' />
}
