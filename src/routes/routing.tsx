import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { createFileRoute } from '@tanstack/react-router'
import { Plus, RefreshCw, Upload } from 'lucide-react'
import { toast } from 'sonner'
import { useBatchImportSchedule, useScheduleGroups, useSetScheduleEnabled, useUpdateScheduleItem } from '@/lib/hooks'
import type { ScheduleItem } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { KpiCard } from '@/components/kpi-card'
import { ScheduleTreeTable } from '@/components/schedule-tree-table'

export const Route = createFileRoute('/routing')({ component: RoutingPage })

interface EditForm {
  name: string
  weight: number
}

function EditItemDialog({ item, onOpenChange }: { item: ScheduleItem | null; onOpenChange: (open: boolean) => void }) {
  const update = useUpdateScheduleItem()
  const form = useForm<EditForm>({ values: { name: item?.name ?? '', weight: item?.weight ?? 0 } })

  function onSubmit(values: EditForm) {
    if (!item) return
    update.mutate(
      { itemId: item.id, name: values.name, weight: values.weight },
      {
        onSuccess: () => {
          toast.success('已保存')
          onOpenChange(false)
        },
      }
    )
  }

  return (
    <Dialog open={!!item} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>编辑规则</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
            <FormField
              control={form.control}
              name='name'
              rules={{ required: '请输入名称' }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>名称</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='weight'
              rules={{ required: '请输入权重', min: { value: 0, message: '权重不能为负' } }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>权重</FormLabel>
                  <FormControl>
                    <Input type='number' {...field} onChange={(e) => field.onChange(e.target.valueAsNumber)} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type='submit' disabled={update.isPending}>
                保存
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

function BatchImportDialog({
  open,
  onOpenChange,
  groupId,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  groupId: string
}) {
  const [raw, setRaw] = useState('')
  const batchImport = useBatchImportSchedule()

  const entries = useMemo(() => {
    return raw
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [name, weightStr] = line.split(',').map((s) => s.trim())
        const weight = Number(weightStr)
        return { name, weight: Number.isFinite(weight) ? weight : 0 }
      })
      .filter((e) => e.name)
  }, [raw])

  function onSubmit() {
    if (!entries.length) return
    batchImport.mutate(
      { groupId, entries },
      {
        onSuccess: () => {
          toast.success(`已导入 ${entries.length} 条`)
          setRaw('')
          onOpenChange(false)
        },
      }
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>批量导入规则</DialogTitle>
        </DialogHeader>
        <div className='space-y-3'>
          <Textarea
            placeholder={'每行一条，格式：名称,权重\n例如：\n规则-上海节点,20'}
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            rows={6}
          />
          {entries.length > 0 && (
            <div className='rounded-md border p-2 text-xs text-muted-foreground'>
              解析出 {entries.length} 条：{entries.map((e) => e.name).join('、')}
            </div>
          )}
        </div>
        <DialogFooter>
          <Button onClick={onSubmit} disabled={!entries.length || batchImport.isPending}>
            导入
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function RoutingPage() {
  const { data: groups = [], refetch } = useScheduleGroups()
  const setEnabled = useSetScheduleEnabled()
  const [expandedGroupIds, setExpandedGroupIds] = useState<Set<string>>(() => new Set(['g1', 'g2']))
  const [editingItem, setEditingItem] = useState<ScheduleItem | null>(null)
  const [importOpen, setImportOpen] = useState(false)

  const totalItems = groups.reduce((sum, g) => sum + g.items.length, 0)
  const enabledItems = groups.reduce((sum, g) => sum + g.items.filter((i) => i.enabled).length, 0)
  const downItems = groups.reduce((sum, g) => sum + g.items.filter((i) => i.status === 'down').length, 0)

  function toggleGroup(groupId: string) {
    setExpandedGroupIds((prev) => {
      const next = new Set(prev)
      if (next.has(groupId)) next.delete(groupId)
      else next.add(groupId)
      return next
    })
  }

  function handleToggleItem(item: ScheduleItem, enabled: boolean) {
    setEnabled.mutate({ itemId: item.id, enabled }, { onError: () => toast.error('切换失败，已回滚') })
  }

  return (
    <div className='space-y-5'>
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-lg font-semibold'>智能调度</h1>
          <p className='text-sm text-muted-foreground'>按分组管理调度规则的启用状态与权重</p>
        </div>
        <div className='flex items-center gap-2'>
          <Button variant='outline' size='sm' onClick={() => setImportOpen(true)}>
            <Upload className='h-3.5 w-3.5' />
            批量导入
          </Button>
          <Button size='sm'>
            <Plus className='h-3.5 w-3.5' />
            新增分组
          </Button>
          <Button variant='outline' size='icon' onClick={() => refetch()}>
            <RefreshCw className='h-4 w-4' />
          </Button>
        </div>
      </div>

      <div className='grid grid-cols-3 gap-4'>
        <KpiCard label='规则总数' value={String(totalItems)} />
        <KpiCard label='已启用' value={String(enabledItems)} tone='success' />
        <KpiCard label='不可用' value={String(downItems)} tone={downItems > 0 ? 'danger' : 'default'} />
      </div>

      <div className='rounded-xl border bg-card shadow-sm'>
        <ScheduleTreeTable
          groups={groups}
          expandedGroupIds={expandedGroupIds}
          onToggleGroup={toggleGroup}
          onToggleItem={handleToggleItem}
          onEditItem={setEditingItem}
        />
      </div>

      <EditItemDialog item={editingItem} onOpenChange={(open) => !open && setEditingItem(null)} />
      <BatchImportDialog open={importOpen} onOpenChange={setImportOpen} groupId={groups[0]?.id ?? 'g1'} />
    </div>
  )
}
