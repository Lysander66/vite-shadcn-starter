import { Link } from '@tanstack/react-router'
import { LogoMark } from '@/components/logo-mark'
import './auth.css'

type AuthLayoutProps = {
  children: React.ReactNode
  title: string
  subtitle: string
  footer: React.ReactNode
}

export function AuthLayout({ children, title, subtitle, footer }: AuthLayoutProps) {
  return (
    <div className='mf-auth dark'>
      <div className='mf-auth-grain' />

      {/* 顶部 header */}
      <header className='mf-auth-nav'>
        <Link to='/' className='mf-auth-logo'>
          <LogoMark size={28} />
          <span className='mf-auth-logo-text'>MuseFlow</span>
        </Link>
      </header>

      {/* 表单区域 */}
      <div className='mf-auth-inner'>
        <div className='mf-auth-header'>
          <h1 className='mf-auth-title'>{title}</h1>
          <p className='mf-auth-subtitle'>{subtitle}</p>
        </div>

        <div className='mf-auth-card'>{children}</div>

        <div className='mf-auth-footer'>{footer}</div>

        <p className='mf-auth-terms'>
          继续即代表你同意 <a href='/terms'>服务条款</a> 和 <a href='/privacy'>隐私政策</a>
        </p>
      </div>
    </div>
  )
}
