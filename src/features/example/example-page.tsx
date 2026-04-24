import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

type Status = 'published' | 'draft' | 'pending'

interface ExampleRecord {
  id: number
  title: string
  status: Status
  author: string
  created_at: string
}

const MOCK_DATA: ExampleRecord[] = [
  { id: 1, title: '如何用 AI 提升内容创作效率', status: 'published', author: 'Alice', created_at: '2026-04-20 10:30' },
  { id: 2, title: '2026 年前端技术趋势盘点', status: 'published', author: 'Bob', created_at: '2026-04-19 14:15' },
  { id: 3, title: 'React 19 新特性实战指南', status: 'draft', author: 'Alice', created_at: '2026-04-18 09:00' },
  { id: 4, title: 'TanStack Router 完全指南', status: 'pending', author: 'Charlie', created_at: '2026-04-17 16:45' },
  { id: 5, title: 'Tailwind CSS v4 迁移实录', status: 'draft', author: 'Bob', created_at: '2026-04-16 11:20' },
]

const STATUS_MAP: Record<Status, { label: string; variant: 'default' | 'secondary' | 'outline' }> = {
  published: { label: '已发布', variant: 'default' },
  draft: { label: '草稿', variant: 'secondary' },
  pending: { label: '待审核', variant: 'outline' },
}

export function ExamplePage() {
  return (
    <div className='space-y-4 p-6'>
      <h1 className='text-2xl font-bold'>示例列表</h1>
      <div className='rounded-md border'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className='w-12'>#</TableHead>
              <TableHead>标题</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>作者</TableHead>
              <TableHead>创建时间</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_DATA.map((row) => {
              const { label, variant } = STATUS_MAP[row.status]
              return (
                <TableRow key={row.id}>
                  <TableCell className='text-muted-foreground'>{row.id}</TableCell>
                  <TableCell className='font-medium'>{row.title}</TableCell>
                  <TableCell>
                    <Badge variant={variant}>{label}</Badge>
                  </TableCell>
                  <TableCell className='text-muted-foreground'>{row.author}</TableCell>
                  <TableCell className='text-muted-foreground'>{row.created_at}</TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
