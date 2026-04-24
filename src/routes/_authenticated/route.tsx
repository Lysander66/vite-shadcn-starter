import { createFileRoute } from '@tanstack/react-router'
import { AuthenticatedLayout } from '@/components/layout/authenticated-layout'

export const Route = createFileRoute('/_authenticated')({
  // TODO: uncomment and wire up real auth check
  // beforeLoad: () => {
  //   const token = getCookie('thisisjustarandomstring')
  //   if (!token) throw redirect({ to: '/sign-in' })
  // },
  component: AuthenticatedLayout,
})
