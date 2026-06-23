import Link from "next/link"
import type { ReactNode } from "react"
import {
  LuFile,
  LuBell,
  LuShield,
  LuArrowUpRight,
  LuTerminal,
} from "react-icons/lu"
import { getLatestVersion } from "@/lib/src/versions"

export default function Page() {
  const latest = getLatestVersion()
  const docsHref = latest ? `/${latest.path}` : "/"

  return (
    <>
      <div className="backdrop" />
      <div className="dots" />

      <main className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-16 pt-10 sm:pt-16">
        {/* Hero */}
        <div className="reveal flex flex-col items-start gap-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-3 py-1 font-mono text-[11px] text-muted-foreground">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            next.js server · running on 127.0.0.1
          </span>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl">
            Desktop apps, built the{" "}
            <span className="inline-block bg-linear-to-r from-primary to-amber-300 bg-clip-text pb-1 text-transparent">
              Next.js way
            </span>
            <span className="caret text-primary">_</span>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
            App Router, Server Components and API routes — running live inside
            Electron, with native APIs one hook away. Secure by default.
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <Link
              href="https://github.com/FlyingTurkman/nextop-app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition hover:opacity-90"
            >
              Star on GitHub
              <LuArrowUpRight aria-hidden />
            </Link>
            <Link
              href={docsHref}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/40 px-5 py-2.5 text-sm font-semibold text-foreground transition hover:bg-card/70"
            >
              Docs
              <LuArrowUpRight aria-hidden />
            </Link>
            <span className="font-mono text-xs text-muted-foreground">
              edit <span className="text-primary">app/</span>page.tsx
            </span>
          </div>
        </div>

        {/* Bento grid */}
        <div
          className="reveal mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:grid-rows-2"
          style={{ animationDelay: "120ms" }}
        >
          {/* Brand tile */}
          <div className="tile tile-glow flex flex-col justify-between p-6 sm:row-span-2">
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-xl font-black text-primary-foreground">
                N
              </span>
              <span className="kbd">React 19</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">NextOP</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                The fullstack React framework for the desktop. One codebase, real
                Next.js on the inside, a native shell on the outside.
              </p>
            </div>
          </div>

          <FeatureTile
            label="Filesystem"
            title="Sandboxed file access"
            desc="Root-scoped reads & writes via useFs — path traversal blocked by default."
            icon={<LuFile size={18} />}
            className="sm:col-span-2"
          />

          <FeatureTile
            label="Native API"
            title="Notifications & more"
            desc="Clipboard, shell, menus and secure storage as React hooks."
            icon={<LuBell size={18} />}
          />

          <FeatureTile
            label="Hardened"
            title="Secure by default"
            desc="Context isolation, sandbox and navigation guards out of the box."
            icon={<LuShield size={18} />}
          />
        </div>

        {/* Quick start */}
        <div
          className="reveal mt-4 flex flex-col gap-3 rounded-xl border border-border bg-card/40 p-5 sm:flex-row sm:items-center sm:justify-between"
          style={{ animationDelay: "200ms" }}
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground ring-1 ring-border">
              <LuTerminal size={18} />
            </span>
            <code className="font-mono text-sm text-foreground">
              npx create-nextop-app my-app
            </code>
          </div>
          <Link
            href={docsHref}
            className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary transition hover:opacity-80 sm:self-auto"
          >
            Read the docs
            <LuArrowUpRight aria-hidden />
          </Link>
        </div>
      </main>
    </>
  )
}

function FeatureTile({
  label,
  title,
  desc,
  icon,
  className = "",
}: {
  label: string
  title: string
  desc: string
  icon: ReactNode
  className?: string
}) {
  return (
    <div className={`tile group flex flex-col justify-between p-5 ${className}`}>
      <div className="flex w-full items-center justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground ring-1 ring-border transition group-hover:bg-primary group-hover:text-primary-foreground">
          {icon}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {label}
        </span>
      </div>
      <div className="mt-6">
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{desc}</p>
      </div>
    </div>
  )
}
