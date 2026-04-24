import { createFileRoute } from '@tanstack/react-router'
import { ExamplePage } from '@/features/example/example-page'

export const Route = createFileRoute('/_authenticated/example/')({
  component: ExamplePage,
})
