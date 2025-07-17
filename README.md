# monorepo

## getting started

Of course, `pnpm i`

**From monorepo root** `pnpm start` will:

1. load .env file from monorepo root
2. start all the apps in `apps/` under a unified logger

**From any workspace** `pnpm start` will start the development server for the given workspace. Be careful that it may not load env.

## deep dive in the monorepo

The monorepo differs from taskworld's one in many aspects, but principally:

### 1. the monorepo represents a product as a whole

While you can open a workspace individually, launch it locally and work in it (which is more convenient), the monorepo should be seen as one big project which contains multiple components. Therefore, it is possible (and encouraged) to **use the root** `pnpm start` as development environment, as well as opening the monorepo from its root.

### 2. the dependencies are hoisted in the monorepo

We do this for 2 reasons:

1. it avoids installing dependencies twice (for example for multiple nestjs services)
2. with the right tools and right settings, we can avoid building libs before using them.

### 3. libs are linked rather than published to npm

With a combination of hoisted dependencies (`node-linker = hoisted`), linked workspaces (`link-workspace-packages = true`), exposing typescript sources in the lib (`"main": "src/index.ts"` and `"types": "src/index.ts"`) and leveraging `vite` for building applications, the libs will be properly compiled within the application without having to build/publish them individually.

This works natively without any configuration because workspaces are (sym)linked and vite's default bundling behavior is to include symlinked libs in the build as if they were part of the main src.

We do this for 2 reasons:

1. It's a faster development cycle since we don't need orchestrated processes or subprocesses for `tsc --watch` for libs
2. DX is slightly better because when we "cmd+click" on a source, we land directly in the .ts file and modifying it directly impacts the consumers of the lib

The only cost is to use `vite` for producing builds, which is supported at _very low_ cost in BE and already a standard for FE.
