# vite-shadcn-starter

React + Vite + TanStack Router + shadcn/ui starter template with sidebar layout, dark mode, auth skeleton, and example page.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 7**
- **TanStack Router** (file-based routing)
- **TanStack Query** (server state)
- **shadcn/ui** + **Tailwind CSS v4**
- **Zustand** (client state)
- **Axios** + **React Hook Form** + **Zod**

## Quick Start

```bash
git clone git@github.com:Lysander66/vite-shadcn-starter.git my-app
cd my-app
pnpm install
pnpm dev
```

## Init Script

Clones the template and patches `package.json` in one command:

```bash
./init-frontend.sh my-app
```

## Mock Auth

Ships with mock auth so you can see the full UI without a backend.  
See [`TEMPLATE.md`](./TEMPLATE.md) for instructions on wiring up real auth.

## Credits

Based on [shadcn-admin](https://github.com/satnaing/shadcn-admin).

## License

MIT
