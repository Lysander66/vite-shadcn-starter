import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { ScheduleGroup, TimeWindow } from '@/lib/mock-data'

export function useOverviewKpis(window: TimeWindow) {
  return useQuery({
    queryKey: ['overview', 'kpis', window],
    queryFn: () => api.overview.kpis(window),
    staleTime: 30_000,
  })
}

export function useOverviewSeries(window: TimeWindow) {
  return useQuery({
    queryKey: ['overview', 'series', window],
    queryFn: () => api.overview.series(window),
    staleTime: 30_000,
  })
}

export function useOverviewBreakdown() {
  return useQuery({
    queryKey: ['overview', 'breakdown'],
    queryFn: () => api.overview.breakdown(),
    staleTime: 60_000,
  })
}

export function useScheduleGroups() {
  return useQuery({
    queryKey: ['schedule', 'groups'],
    queryFn: () => api.schedule.groups(),
    staleTime: 15_000,
  })
}

export function useSetScheduleEnabled() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ itemId, enabled }: { itemId: string; enabled: boolean }) => api.schedule.setEnabled(itemId, enabled),
    onMutate: async ({ itemId, enabled }) => {
      await queryClient.cancelQueries({ queryKey: ['schedule', 'groups'] })
      const previous = queryClient.getQueryData<ScheduleGroup[]>(['schedule', 'groups'])
      queryClient.setQueryData<ScheduleGroup[]>(['schedule', 'groups'], (groups) =>
        groups?.map((g) => ({ ...g, items: g.items.map((i) => (i.id === itemId ? { ...i, enabled } : i)) }))
      )
      return { previous }
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(['schedule', 'groups'], context.previous)
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['schedule', 'groups'] })
    },
  })
}

export function useUpdateScheduleItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ itemId, name, weight }: { itemId: string; name: string; weight: number }) =>
      api.schedule.update(itemId, { name, weight }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['schedule', 'groups'] })
    },
  })
}

export function useBatchImportSchedule() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ groupId, entries }: { groupId: string; entries: { name: string; weight: number }[] }) =>
      api.schedule.batchImport(groupId, entries),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['schedule', 'groups'] })
    },
  })
}
