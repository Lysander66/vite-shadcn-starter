# TEMPLATE.md

## 接入真实后端

`src/lib/api.ts` 里的每个方法目前都是读写 `src/lib/mock-data.ts` 的内存数据、用 `setTimeout` 模拟网络延迟。接入真实后端时逐个替换函数体即可，返回类型和调用方（`src/lib/hooks.ts`）都不用改：

```ts
// 之前
kpis: async (window: TimeWindow): Promise<OverviewKpis> => {
  await delay()
  return makeOverviewKpis(window)
},

// 之后
kpis: async (window: TimeWindow): Promise<OverviewKpis> => {
  const res = await fetch(`/api/overview/kpis?window=${window}`)
  return res.json()
},
```

改完可以删掉 `src/lib/mock-data.ts` 里不再需要的生成函数；类型定义（`OverviewKpis`、`ScheduleGroup` 等）如果和后端字段一致可以继续放在这个文件里，或者挪到单独的 `types.ts`。

---

## 添加导航项/页面

1. `src/routes/<name>.tsx` 用 `createFileRoute` 注册页面（参考 `src/routes/routing.tsx`）
2. `src/routes/__root.tsx` 里的 `NAV_ITEMS` 加一项 `{ to: '/<name>', label: '...' }`
3. 如果页面要请求数据，在 `src/lib/api.ts` 加方法、`src/lib/hooks.ts` 加对应的 `useQuery`/`useMutation` 封装

---

## 复用的 UI 模式

- `src/components/kpi-card.tsx` — 顶部指标卡片
- `src/components/schedule-tree-table.tsx` — 可展开的两层树表格（分组 → 明细行），带行内 `Switch` 乐观更新
- `src/routes/routing.tsx` 里的 `EditItemDialog`/`BatchImportDialog` — 表单弹窗 / 粘贴批量导入弹窗

这些组件里的业务字段（分组、规则、权重等）都是占位示例，可以直接改名字段或整体替换。
