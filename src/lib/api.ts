export interface Persona {
  role: string
  tone?: string
  content_pillars?: string[]
  extra?: string
}

export interface AuthUser {
  id: number
  email: string
  name: string
  plan: string
  role: string
}

export interface TokenResponse {
  access_token: string
  token_type: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  name: string
  password: string
  invite_code?: string
}

export interface Account {
  id: number
  display_name: string
  platform: string
  browser_id: number
  profile_no?: number
  city?: string
  proxy_ip?: string
  cdp_endpoint?: string
  status: string
  login_status?: string
  created_at: string
  persona: Persona
  user_id?: string
  nickname?: string
  avatar_url?: string
  logged_in_at?: string
}

export interface Browser {
  id: number
  profile_no: number
  proxy_ip?: string
  city?: string
}

export interface AccountCreate {
  browser_id: number
  platform: string
  user_id?: string
  nickname?: string
  avatar_url?: string
}

export interface PreLoginStatusOut {
  logged_in: boolean
  user_id?: string
  nickname?: string
  avatar_url?: string
}

export interface LoginStartOut {
  screenshot_b64: string
  expires_in: number
  already_logged_in: boolean
  user_id?: string
  nickname?: string
  avatar_url?: string
}

export interface LoginStatusOut {
  logged_in: boolean
}

export interface ExternalAccount {
  id: number
  platform: string
  user_id: string
  nickname?: string
  avatar_url?: string
  interval_hours: number
  last_scraped_at?: string
  status: string
  created_at: string
}

export interface ExternalAccountCreate {
  account_id: number
  url: string
  interval_hours?: number
}

export interface XhsNote {
  id: number
  note_id: string
  url: string
  title: string
  content: string
  tags: string[]
  author_id: string
  author_name: string
  like_count_raw: string
  favorite_count_raw: string
  comment_count_raw: string
  share_count_raw: string
  image_urls: string[]
  note_type: string
  ip_location?: string
  published_at?: string
  scraped_at: string
}

export interface PaginatedNotes {
  items: XhsNote[]
  total: number
}

export interface Post {
  id: number
  account_id: number
  post_id: string
  platform: string
  title: string
  topic: string
  pillar: string
  hashtags: string[]
  published_at?: string
  created_at: string
  display_name?: string
  nickname?: string
  avatar_url?: string
}

export interface PostDetail extends Post {
  body: string
}

export interface PostingSchedule {
  id: number
  account_id: number
  enabled: number
  daily_min: number
  daily_max: number
  window_start: string
  window_end: string
  dry_run: number
  next_run_at: string | null
  last_run_at: string | null
  runs_today: number
  runs_today_date: string | null
  runs_target_today: number
  today_slots: string[]
}

async function request<T>(path: string, init?: RequestInit & { noAuthRedirect?: boolean }): Promise<T> {
  const { useAuthStore } = await import('@/stores/auth-store')
  const token = useAuthStore.getState().auth.accessToken

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(init?.headers as Record<string, string>),
  }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(path, { ...init, headers })

  if (res.status === 401) {
    if (init?.noAuthRedirect) {
      throw new Error('邮箱或密码错误')
    }
    useAuthStore.getState().auth.reset()
    window.location.href = '/sign-in'
    return undefined as T
  }

  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText)
    throw new Error(`${res.status} ${text}`)
  }
  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

export const api = {
  auth: {
    login: (body: LoginRequest) =>
      request<TokenResponse>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(body),
        noAuthRedirect: true,
      }),
    register: (body: RegisterRequest) =>
      request<TokenResponse>('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(body),
        noAuthRedirect: true,
      }),
    me: () => request<AuthUser>('/api/auth/me'),
  },
  accounts: {
    list: () => request<Account[]>('/api/accounts'),
    create: (body: AccountCreate) =>
      request<Account>('/api/accounts', {
        method: 'POST',
        body: JSON.stringify(body),
      }),
    delete: (id: number) => request<void>(`/api/accounts/${id}`, { method: 'DELETE' }),
    updatePersona: (id: number, persona: Persona) =>
      request<Account>(`/api/accounts/${id}/persona`, {
        method: 'PUT',
        body: JSON.stringify(persona),
      }),
    loginStart: (id: number) =>
      request<LoginStartOut>(`/api/accounts/${id}/login/start`, {
        method: 'POST',
      }),
    loginStatus: (id: number) => request<LoginStatusOut>(`/api/accounts/${id}/login/status`),
    run: (id: number, topic?: string, dryRun?: boolean) =>
      request<{ status: string }>(`/api/accounts/${id}/run`, {
        method: 'POST',
        body: JSON.stringify({
          topic: topic || null,
          dry_run: dryRun ?? false,
        }),
      }),
    getSchedule: (id: number) => request<PostingSchedule | null>(`/api/accounts/${id}/schedule`),
    updateSchedule: (
      id: number,
      body: Omit<
        PostingSchedule,
        | 'id'
        | 'account_id'
        | 'next_run_at'
        | 'last_run_at'
        | 'runs_today'
        | 'runs_today_date'
        | 'runs_target_today'
        | 'today_slots'
      >
    ) =>
      request<PostingSchedule>(`/api/accounts/${id}/schedule`, {
        method: 'PUT',
        body: JSON.stringify(body),
      }),
  },
  preLogin: {
    start: (body: { browser_id: number; platform: string }) =>
      request<LoginStartOut>('/api/accounts/login/start', {
        method: 'POST',
        body: JSON.stringify(body),
      }),
    status: (browser_id: number, platform: string) =>
      request<PreLoginStatusOut>(`/api/accounts/login/status?browser_id=${browser_id}&platform=${platform}`),
  },
  browsers: {
    available: () => request<Browser[]>('/api/browsers/available'),
  },
  externalAccounts: {
    list: (accountId?: number) =>
      request<ExternalAccount[]>(accountId != null ? `/api/references?account_id=${accountId}` : '/api/references'),
    notes: (platform: string, authorId: string, page = 1, perPage = 20) =>
      request<PaginatedNotes>(
        `/api/reference-notes?platform=${platform}&author_id=${authorId}&page=${page}&per_page=${perPage}`
      ),
    create: (body: ExternalAccountCreate) =>
      request<ExternalAccount>('/api/references', {
        method: 'POST',
        body: JSON.stringify(body),
      }),
    delete: (accountId: number, refId: number) =>
      request<void>(`/api/references?account_id=${accountId}&ref_id=${refId}`, {
        method: 'DELETE',
      }),
  },
  posts: {
    list: (accountId?: number, limit = 100) =>
      request<Post[]>(`/api/posts${accountId != null ? `?account_id=${accountId}&limit=${limit}` : `?limit=${limit}`}`),
    get: (id: number) => request<PostDetail>(`/api/posts/${id}`),
    publish: (id: number) => request<{ status: string }>(`/api/posts/${id}/publish`, { method: 'POST' }),
  },
}
