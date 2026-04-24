import { Link, useSearch } from '@tanstack/react-router'
import { AuthLayout } from '../auth-layout'
import { UserAuthForm } from './components/user-auth-form'

export function SignIn() {
  const { redirect } = useSearch({ from: '/(auth)/sign-in' })

  return (
    <AuthLayout
      title='欢迎回来'
      subtitle='使用你的账号继续'
      footer={
        <>
          还没有账号？ <Link to='/sign-up'>免费注册</Link>
        </>
      }
    >
      <UserAuthForm redirectTo={redirect} />
    </AuthLayout>
  )
}
