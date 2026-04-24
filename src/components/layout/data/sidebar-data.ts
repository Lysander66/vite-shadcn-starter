import { FileText } from 'lucide-react'
import { LogoIcon } from '@/components/logo-mark'
import { type SidebarData } from '../types'

export const sidebarData: SidebarData = {
  user: {
    name: 'Demo',
    email: 'demo@example.com',
    avatar: '/avatars/shadcn.jpg',
  },
  teams: [
    {
      name: 'My App',
      logo: LogoIcon,
      plan: '示例应用',
    },
  ],
  navGroups: [
    {
      title: 'General',
      items: [
        {
          title: '示例列表',
          url: '/example',
          icon: FileText,
        },
      ],
    },
  ],
}
