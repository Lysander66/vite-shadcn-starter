import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { RefreshCw } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useOverviewBreakdown, useOverviewKpis, useOverviewSeries } from '@/lib/hooks'
import type { TimeWindow } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { KpiCard } from '@/components/kpi-card'

export const Route = createFileRoute('/')({ component: OverviewPage })

const WINDOWS: { key: TimeWindow; label: string }[] = [
  { key: '1h', label: '1小时' },
  { key: '6h', label: '6小时' },
  { key: '24h', label: '24小时' },
  { key: 'today', label: '今日' },
]

function fmtTime(unix: number) {
  return new Date(unix).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
}

function fmtPct(v: number) {
  return `${(v * 100).toFixed(1)}%`
}

function OverviewPage() {
  const [window, setWindow] = useState<TimeWindow>('24h')
  const kpis = useOverviewKpis(window)
  const series = useOverviewSeries(window)
  const breakdown = useOverviewBreakdown()

  return (
    <div className='space-y-5'>
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-lg font-semibold'>总览</h1>
          <p className='text-sm text-muted-foreground'>核心指标与业务趋势一览</p>
        </div>
        <div className='flex items-center gap-2'>
          <div className='flex items-center rounded-md border p-0.5'>
            {WINDOWS.map((w) => (
              <button
                key={w.key}
                onClick={() => setWindow(w.key)}
                className={
                  'rounded-sm px-2.5 py-1 text-xs font-medium transition-colors ' +
                  (window === w.key
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:text-foreground')
                }
              >
                {w.label}
              </button>
            ))}
          </div>
          <Button
            variant='outline'
            size='icon'
            onClick={() => {
              kpis.refetch()
              series.refetch()
              breakdown.refetch()
            }}
          >
            <RefreshCw className='h-4 w-4' />
          </Button>
        </div>
      </div>

      <div className='grid grid-cols-2 gap-4 md:grid-cols-4'>
        <KpiCard label='请求总数' value={(kpis.data?.totalRequests ?? 0).toLocaleString('zh-CN')} />
        <KpiCard
          label='成功率'
          value={kpis.data ? fmtPct(kpis.data.successRate) : '—'}
          tone={kpis.data && kpis.data.successRate < 0.99 ? 'warning' : 'success'}
        />
        <KpiCard label='平均延迟' value={kpis.data ? `${kpis.data.avgLatencyMs} ms` : '—'} />
        <KpiCard
          label='告警数'
          value={String(kpis.data?.alertCount ?? 0)}
          tone={kpis.data && kpis.data.alertCount > 0 ? 'danger' : 'default'}
        />
      </div>

      <div className='rounded-xl border bg-card p-4 shadow-sm'>
        <p className='mb-3 text-sm font-medium'>请求量趋势</p>
        <div className='h-64'>
          <ResponsiveContainer width='100%' height='100%'>
            <AreaChart data={series.data ?? []} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id='fillValue' x1='0' y1='0' x2='0' y2='1'>
                  <stop offset='5%' stopColor='var(--primary)' stopOpacity={0.35} />
                  <stop offset='95%' stopColor='var(--primary)' stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray='3 3' vertical={false} className='stroke-border' />
              <XAxis dataKey='time' tickFormatter={fmtTime} tick={{ fontSize: 11 }} minTickGap={40} />
              <YAxis tick={{ fontSize: 11 }} width={48} />
              <Tooltip
                labelFormatter={(v) => fmtTime(Number(v))}
                formatter={(v) => [Number(v).toLocaleString('zh-CN'), '请求量']}
              />
              <Area type='monotone' dataKey='value' stroke='var(--primary)' fill='url(#fillValue)' strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className='rounded-xl border bg-card p-4 shadow-sm'>
        <p className='mb-3 text-sm font-medium'>按业务线分布</p>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>业务线</TableHead>
              <TableHead className='text-right'>请求数</TableHead>
              <TableHead className='text-right'>占比</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {breakdown.data?.map((row) => (
              <TableRow key={row.name}>
                <TableCell className='font-medium'>{row.name}</TableCell>
                <TableCell className='text-right font-mono tabular-nums'>{row.count.toLocaleString('zh-CN')}</TableCell>
                <TableCell className='text-right font-mono tabular-nums'>{fmtPct(row.ratio)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
