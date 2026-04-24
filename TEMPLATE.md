# TEMPLATE.md

## 接入真实 Auth

**1. `src/stores/auth-store.ts`** — 删掉 `MOCK_USER`，改两处初始值：

```ts
user: null,
const initToken = cookieState ? JSON.parse(cookieState) : ''
```

**2. `src/routes/_authenticated/route.tsx`** — 取消注释 `beforeLoad`：

```ts
beforeLoad: () => {
  const token = getCookie('thisisjustarandomstring')
  if (!token) throw redirect({ to: '/sign-in' })
},
```

**3. `authenticated-layout.tsx`** — 无需改，`api.auth.me()` 已就位，后端返回 `{ id, email, name, role }` 即可。

---

## 添加业务页

1. `src/features/<module>/` 写页面组件
2. `src/routes/_authenticated/<module>/index.tsx` 注册路由
3. `src/components/layout/data/sidebar-data.ts` 加菜单项

---

## 删除示例页

```bash
rm -rf src/features/example src/routes/_authenticated/example
```
