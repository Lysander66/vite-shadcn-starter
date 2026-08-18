import { Fragment } from 'react'
import { ChevronDown, ChevronRight, Pencil } from 'lucide-react'
import type { ScheduleGroup, ScheduleItem, ScheduleStatus } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const STATUS_LABEL: Record<ScheduleStatus, string> = { healthy: '正常', degraded: '降级', down: '不可用' }
const STATUS_VARIANT: Record<ScheduleStatus, 'default' | 'secondary' | 'destructive'> = {
  healthy: 'secondary',
  degraded: 'default',
  down: 'destructive',
}

function fmtUpdatedAt(unix: number) {
  return new Date(unix).toLocaleString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

interface ScheduleTreeTableProps {
  groups: ScheduleGroup[]
  expandedGroupIds: Set<string>
  onToggleGroup: (groupId: string) => void
  onToggleItem: (item: ScheduleItem, enabled: boolean) => void
  onEditItem: (item: ScheduleItem) => void
}

export function ScheduleTreeTable({
  groups,
  expandedGroupIds,
  onToggleGroup,
  onToggleItem,
  onEditItem,
}: ScheduleTreeTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>名称</TableHead>
          <TableHead>状态</TableHead>
          <TableHead className='text-right'>权重</TableHead>
          <TableHead>更新时间</TableHead>
          <TableHead className='w-24 text-center'>启用</TableHead>
          <TableHead className='w-16' />
        </TableRow>
      </TableHeader>
      <TableBody>
        {groups.map((group) => {
          const expanded = expandedGroupIds.has(group.id)
          return (
            <Fragment key={group.id}>
              <TableRow
                className='cursor-pointer bg-muted/40 hover:bg-muted/60'
                onClick={() => onToggleGroup(group.id)}
              >
                <TableCell colSpan={6} className='font-medium'>
                  <span className='flex items-center gap-1.5'>
                    {expanded ? <ChevronDown className='h-4 w-4' /> : <ChevronRight className='h-4 w-4' />}
                    {group.name}
                    <span className='text-xs font-normal text-muted-foreground'>{group.items.length} 项</span>
                  </span>
                </TableCell>
              </TableRow>
              {expanded &&
                group.items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className='pl-9'>{item.name}</TableCell>
                    <TableCell>
                      <Badge variant={STATUS_VARIANT[item.status]}>{STATUS_LABEL[item.status]}</Badge>
                    </TableCell>
                    <TableCell
                      className={cn('text-right font-mono tabular-nums', !item.enabled && 'text-muted-foreground')}
                    >
                      {item.weight}
                    </TableCell>
                    <TableCell className='text-xs text-muted-foreground'>{fmtUpdatedAt(item.updatedAt)}</TableCell>
                    <TableCell className='text-center'>
                      <Switch checked={item.enabled} onCheckedChange={(v) => onToggleItem(item, v)} />
                    </TableCell>
                    <TableCell>
                      <Button variant='ghost' size='icon' onClick={() => onEditItem(item)}>
                        <Pencil className='h-3.5 w-3.5' />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
            </Fragment>
          )
        })}
      </TableBody>
    </Table>
  )
}
