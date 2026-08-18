export type TimeWindow = '1h' | '6h' | '24h' | 'today'

export interface OverviewKpis {
  totalRequests: number
  successRate: number
  avgLatencyMs: number
  alertCount: number
}

export interface OverviewPoint {
  time: number
  value: number
}

export interface CategoryBreakdown {
  name: string
  count: number
  ratio: number
}

export type ScheduleStatus = 'healthy' | 'degraded' | 'down'

export interface ScheduleItem {
  id: string
  name: string
  status: ScheduleStatus
  enabled: boolean
  weight: number
  updatedAt: number
}

export interface ScheduleGroup {
  id: string
  name: string
  items: ScheduleItem[]
}

const POINTS_PER_WINDOW: Record<TimeWindow, number> = { '1h': 12, '6h': 24, '24h': 24, today: 24 }

const CATEGORY_NAMES = ['核心业务', '增长业务', '内部工具', '合作伙伴']

const now = Date.now()

const WINDOW_SCALE: Record<TimeWindow, number> = { '1h': 1, '6h': 5.6, '24h': 21, today: 15 }

export function makeOverviewKpis(window: TimeWindow): OverviewKpis {
  const scale = WINDOW_SCALE[window]
  return {
    totalRequests: Math.round(5_400 * scale),
    successRate: 0.9923,
    avgLatencyMs: 186,
    alertCount: window === '1h' ? 0 : 3,
  }
}

export function makeOverviewSeries(window: TimeWindow): OverviewPoint[] {
  const count = POINTS_PER_WINDOW[window]
  const stepMs = { '1h': 5 * 60_000, '6h': 15 * 60_000, '24h': 60 * 60_000, today: 60 * 60_000 }[window]
  return Array.from({ length: count }, (_, i) => {
    const base = 3000 + Math.sin(i / 3) * 800
    const noise = (i * 37) % 400
    return { time: now - (count - i) * stepMs, value: Math.round(base + noise) }
  })
}

export function makeCategoryBreakdown(): CategoryBreakdown[] {
  const counts = [52840, 38210, 24960, 12420]
  const total = counts.reduce((a, b) => a + b, 0)
  return CATEGORY_NAMES.map((name, i) => ({ name, count: counts[i], ratio: counts[i] / total }))
}

export const scheduleGroups: ScheduleGroup[] = [
  {
    id: 'g1',
    name: '默认分组',
    items: [
      { id: 'i1', name: '规则-华东节点', status: 'healthy', enabled: true, weight: 60, updatedAt: now - 3_600_000 },
      { id: 'i2', name: '规则-华北节点', status: 'healthy', enabled: true, weight: 40, updatedAt: now - 7_200_000 },
      { id: 'i3', name: '规则-灰度节点', status: 'degraded', enabled: false, weight: 10, updatedAt: now - 1_800_000 },
    ],
  },
  {
    id: 'g2',
    name: '备用分组',
    items: [
      { id: 'i4', name: '规则-备用A', status: 'healthy', enabled: true, weight: 30, updatedAt: now - 86_400_000 },
      { id: 'i5', name: '规则-备用B', status: 'down', enabled: false, weight: 0, updatedAt: now - 43_200_000 },
    ],
  },
]
