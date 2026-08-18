import { type QueryClient } from '@tanstack/react-query'
import { createRootRouteWithContext, Link, Outlet } from '@tanstack/react-router'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/lib/theme'
import { Toaster } from '@/components/ui/sonner'
import { LogoMark } from '@/components/logo-mark'

const NAV_ITEMS = [
  { to: '/', label: '总览' },
  { to: '/routing', label: '智能调度' },
] as const

function RootLayout() {
  const { theme, toggle } = useTheme()

  return (
    <div className='min-h-screen bg-background text-foreground'>
      <nav className='sticky top-0 z-50 flex items-center gap-6 border-b bg-card px-6 py-3'>
        <Link to='/' className='flex items-center gap-2.5 transition-opacity hover:opacity-80'>
          <LogoMark size={28} />
          <span className='text-sm font-bold'>控制台</span>
        </Link>

        <div className='flex items-center gap-1'>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === '/' }}
              className='rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground'
              activeProps={{ className: 'bg-accent text-accent-foreground' }}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button
          onClick={toggle}
          title={theme === 'dark' ? '切换到浅色' : '切换到深色'}
          className='ml-auto flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground'
        >
          {theme === 'dark' ? <Sun className='h-4 w-4' /> : <Moon className='h-4 w-4' />}
        </button>
      </nav>

      <main className='mx-auto max-w-[1920px] px-6 py-5'>
        <Outlet />
      </main>

      <Toaster duration={5000} position='top-right' />
    </div>
  )
}

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  component: RootLayout,
})
