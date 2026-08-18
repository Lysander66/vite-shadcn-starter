import { cn } from '@/lib/utils'

interface KpiCardProps {
  label: string
  value: string
  hint?: string
  tone?: 'default' | 'success' | 'warning' | 'danger'
}

const TONE_BAR: Record<NonNullable<KpiCardProps['tone']>, string> = {
  default: 'bg-primary',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-destructive',
}

export function KpiCard({ label, value, hint, tone = 'default' }: KpiCardProps) {
  return (
    <div className='relative overflow-hidden rounded-xl border bg-card px-4 py-3.5 shadow-sm'>
      <div className={cn('absolute inset-x-0 top-0 h-0.5', TONE_BAR[tone])} />
      <p className='text-xs text-muted-foreground'>{label}</p>
      <p className='mt-1.5 font-mono text-2xl font-semibold tabular-nums'>{value}</p>
      {hint && <p className='mt-1 text-xs text-muted-foreground'>{hint}</p>}
    </div>
  )
}
