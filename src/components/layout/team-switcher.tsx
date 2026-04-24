import { Link } from '@tanstack/react-router'
import { SidebarMenu, SidebarMenuItem } from '@/components/ui/sidebar'
import { LogoIcon } from '@/components/logo-mark'

export function TeamSwitcher() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <Link to='/' className='flex items-center gap-2 px-2 py-1.5'>
          <div
            className='flex aspect-square size-8 items-center justify-center rounded-lg'
            style={{ background: 'linear-gradient(135deg, #c9a86c, #e8c990)' }}
          >
            <LogoIcon className='size-4' stroke='#1a1208' />
          </div>
          <div className='grid flex-1 text-start text-sm leading-tight'>
            <span className='truncate font-semibold'>MuseFlow</span>
            <span className='truncate text-xs text-sidebar-foreground/60'>内容创作自动化</span>
          </div>
        </Link>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
