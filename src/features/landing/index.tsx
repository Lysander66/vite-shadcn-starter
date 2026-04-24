import { Link } from '@tanstack/react-router'
import {
  ArrowRight,
  Sparkles,
  Zap,
  Calendar,
  Share2,
  Brain,
  Globe2,
  Clock,
  BarChart3,
  ChevronRight,
} from 'lucide-react'
import { useAuthStore } from '@/stores/auth-store'
import { LogoMark } from '@/components/logo-mark'
import './landing.css'

const platforms = [
  { name: '小红书' },
  { name: '抖音' },
  { name: 'B站' },
  { name: '微博' },
  { name: '微信公众号' },
  { name: '知乎' },
  { name: 'CSDN' },
  { name: '掘金' },
  { name: '今日头条' },
  { name: 'Instagram' },
  { name: 'LinkedIn' },
  { name: 'X / Twitter' },
  { name: 'YouTube' },
  { name: 'TikTok' },
  { name: 'Facebook' },
]

const steps = [
  {
    num: '01',
    icon: Brain,
    en: 'Generate',
    title: '智能生成',
    desc: 'AI 深度理解品牌风格，从参考内容中提炼洞见，生成高质量原创内容',
  },
  {
    num: '02',
    icon: Globe2,
    en: 'Adapt',
    title: '多平台适配',
    desc: '自动将内容调整为各平台最佳格式——小红书、微博、微信、CSDN 一键适配',
  },
  {
    num: '03',
    icon: Calendar,
    en: 'Schedule',
    title: '智能调度',
    desc: '基于平台流量高峰智能调度，保持稳定发布节奏，无需人工干预',
  },
  {
    num: '04',
    icon: Share2,
    en: 'Publish',
    title: '自动发布',
    desc: '全自动发布到目标平台，支持多账号管理，发布后实时追踪效果数据',
  },
]

const features = [
  {
    icon: Brain,
    title: '品牌风格 AI',
    desc: '从历史内容中学习品牌 tone，生成的每篇内容都像你亲手写的',
  },
  {
    icon: Globe2,
    title: '多平台一体化',
    desc: '支持小红书、CSDN、微博等主流平台，内容一次生成，全渠道分发',
  },
  {
    icon: Calendar,
    title: '智能发布计划',
    desc: '设定节奏，系统自动按时发布，彻底释放你的时间和精力',
  },
  {
    icon: Zap,
    title: '全自动流水线',
    desc: '从采集参考 → 生成 → 配图 → 发布，全程自动化，零手动操作',
  },
  {
    icon: BarChart3,
    title: '效果追踪',
    desc: '发布后持续监测互动数据，帮助你了解什么内容最受欢迎',
  },
  {
    icon: Clock,
    title: '节省 10× 时间',
    desc: '以往需要数小时的内容创作流程，现在缩短到几分钟',
  },
]

const useCases = [
  {
    type: '内容创作者',
    headline: '专注创意，其余交给 AI',
    points: ['自动生成符合平台调性的内容', '批量产出而不失个人特色', '稳定更新让算法持续推流'],
  },
  {
    type: '品牌方',
    headline: '多账号统一管理',
    points: ['跨平台内容一致性保障', '品牌声音精准复制扩展', '发布数据实时汇总分析'],
  },
  {
    type: '内容团队',
    headline: '团队产能 10× 提升',
    points: ['内容策略到发布全链路自动化', '减少重复性人工操作', '内容库随时调取复用'],
  },
]

export function LandingPage() {
  const platformList = [...platforms, ...platforms]
  const { auth } = useAuthStore()
  const isLoggedIn = !!auth.accessToken

  return (
    <div className='mf-landing'>
      {/* ── Navbar ── */}
      <nav className='mf-nav'>
        <div className='mf-nav-inner'>
          <Link to='/' className='mf-logo' onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <LogoMark size={30} />
            <span className='mf-logo-text'>MuseFlow</span>
          </Link>
          <div className='mf-nav-links'>
            <a href='#how'>产品流程</a>
            <a href='#features'>核心功能</a>
            <a href='#cases'>适用场景</a>
          </div>
          <div className='mf-nav-cta'>
            {isLoggedIn ? (
              <Link to='/example' className='mf-btn-gold'>
                控制台
              </Link>
            ) : (
              <>
                <Link to='/sign-in' className='mf-btn-ghost'>
                  登录
                </Link>
                <Link to='/sign-up' className='mf-btn-gold'>
                  免费注册
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className='mf-hero'>
        <div className='mf-hero-bg'>
          <div className='mf-glow mf-glow-gold' />
          <div className='mf-glow mf-glow-cyan' />
          <div className='mf-grain' />
        </div>
        <div className='mf-hero-content'>
          <div className='mf-badge'>
            <Sparkles size={11} />
            <span>AI 全自动内容发布系统</span>
          </div>
          <h1 className='mf-hero-h1'>
            <span className='mf-h1-zh'>从灵感到发布</span>
            <span className='mf-h1-en'>Content on Autopilot</span>
          </h1>
          <p className='mf-hero-sub'>
            MuseFlow 智能生成内容、多平台适配、智能调度、一键发布
            <br />
            让内容创作成为真正的流水线
          </p>
          <div className='mf-hero-actions'>
            <Link to='/sign-up' className='mf-btn-gold-lg'>
              免费开始使用
              <ArrowRight size={16} />
            </Link>
            <a href='#how' className='mf-btn-ghost-lg'>
              探索流程
              <ChevronRight size={16} />
            </a>
          </div>
        </div>
        {/* ── Platform strip (inside hero) ── */}
        <div className='mf-platforms-wrap'>
          <p className='mf-platforms-label'>支持平台</p>
          <div className='mf-platforms'>
            <div className='mf-platforms-track'>
              {platformList.map((p, i) => (
                <div key={i} className='mf-platform-chip'>
                  <span className='mf-platform-dot' />
                  {p.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className='mf-section' id='how'>
        <div className='mf-container'>
          <div className='mf-section-header'>
            <span className='mf-eyebrow'>Pipeline</span>
            <h2 className='mf-section-h2'>全自动内容流水线</h2>
          </div>
          <div className='mf-steps'>
            {steps.map((step, i) => (
              <div key={i} className='mf-step'>
                <div className='mf-step-num'>{step.num}</div>
                <div className='mf-step-icon-wrap'>
                  <step.icon size={20} />
                </div>
                <div className='mf-step-en'>{step.en}</div>
                <h3 className='mf-step-title'>{step.title}</h3>
                <p className='mf-step-desc'>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className='mf-section mf-section-alt' id='features'>
        <div className='mf-container'>
          <div className='mf-section-header'>
            <span className='mf-eyebrow'>Core Features</span>
            <h2 className='mf-section-h2'>为认真做内容的人而生</h2>
          </div>
          <div className='mf-features-grid'>
            {features.map((f, i) => (
              <div key={i} className='mf-feature-card'>
                <div className='mf-feature-icon'>
                  <f.icon size={18} />
                </div>
                <h3 className='mf-feature-title'>{f.title}</h3>
                <p className='mf-feature-desc'>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Use Cases ── */}
      <section className='mf-section' id='cases'>
        <div className='mf-container'>
          <div className='mf-section-header'>
            <span className='mf-eyebrow'>Use Cases</span>
            <h2 className='mf-section-h2'>无论你是谁，MuseFlow 都能帮到你</h2>
          </div>
          <div className='mf-cases-grid'>
            {useCases.map((c, i) => (
              <div key={i} className='mf-case-card'>
                <div className='mf-case-type'>{c.type}</div>
                <h3 className='mf-case-headline'>{c.headline}</h3>
                <ul className='mf-case-points'>
                  {c.points.map((p, j) => (
                    <li key={j}>
                      <span className='mf-check'>✦</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className='mf-cta-section'>
        <div className='mf-cta-border' />
        <div className='mf-cta-glow' />
        <div className='mf-container mf-cta-inner'>
          <h2 className='mf-cta-h2'>开始自动化你的内容工作流</h2>
          <p className='mf-cta-sub'>免费体验，无需信用卡</p>
          <Link to='/sign-up' className='mf-btn-gold-lg'>
            立即免费注册
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className='mf-footer'>
        <div className='mf-container'>
          <p className='mf-footer-copy'>© 2026 MuseFlow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
