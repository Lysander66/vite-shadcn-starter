// 本文件用内存数据模拟接口延迟，保证模板 `pnpm dev` 即可运行、无需真实后端。
// 接入真实后端时，把每个函数体换成 fetch(`${API_BASE}/...`) 调用，返回类型不用变。
import {
  type CategoryBreakdown,
  type OverviewKpis,
  type OverviewPoint,
  type ScheduleGroup,
  type ScheduleItem,
  type TimeWindow,
  makeCategoryBreakdown,
  makeOverviewKpis,
  makeOverviewSeries,
  scheduleGroups,
} from '@/lib/mock-data'

function delay(ms = 350) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export const api = {
  overview: {
    kpis: async (window: TimeWindow): Promise<OverviewKpis> => {
      await delay()
      return makeOverviewKpis(window)
    },
    series: async (window: TimeWindow): Promise<OverviewPoint[]> => {
      await delay()
      return makeOverviewSeries(window)
    },
    breakdown: async (): Promise<CategoryBreakdown[]> => {
      await delay()
      return makeCategoryBreakdown()
    },
  },
  schedule: {
    groups: async (): Promise<ScheduleGroup[]> => {
      await delay()
      return scheduleGroups
    },
    setEnabled: async (itemId: string, enabled: boolean): Promise<ScheduleItem> => {
      await delay(200)
      const item = scheduleGroups.flatMap((g) => g.items).find((i) => i.id === itemId)
      if (!item) throw new Error(`规则不存在: ${itemId}`)
      item.enabled = enabled
      item.updatedAt = Date.now()
      return item
    },
    update: async (itemId: string, patch: { name: string; weight: number }): Promise<ScheduleItem> => {
      await delay()
      const item = scheduleGroups.flatMap((g) => g.items).find((i) => i.id === itemId)
      if (!item) throw new Error(`规则不存在: ${itemId}`)
      item.name = patch.name
      item.weight = patch.weight
      item.updatedAt = Date.now()
      return item
    },
    batchImport: async (groupId: string, entries: { name: string; weight: number }[]): Promise<ScheduleGroup> => {
      await delay()
      const group = scheduleGroups.find((g) => g.id === groupId)
      if (!group) throw new Error(`分组不存在: ${groupId}`)
      const startId = group.items.length
      entries.forEach((e, i) => {
        group.items.push({
          id: `${groupId}-import-${startId + i}-${Date.now()}`,
          name: e.name,
          weight: e.weight,
          status: 'healthy',
          enabled: true,
          updatedAt: Date.now(),
        })
      })
      return group
    },
  },
}
