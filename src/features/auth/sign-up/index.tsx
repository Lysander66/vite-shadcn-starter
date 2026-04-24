import { Link } from '@tanstack/react-router'
import { AuthLayout } from '../auth-layout'
import { SignUpForm } from './components/sign-up-form'

export function SignUp() {
  return (
    <AuthLayout
      title='创建账号'
      subtitle='开始你的 AI 内容自动化之旅'
      footer={
        <>
          已有账号？ <Link to='/sign-in'>登录</Link>
        </>
      }
    >
      <SignUpForm />
    </AuthLayout>
  )
}
