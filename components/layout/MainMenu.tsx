'use client'

import Link from "next/link"
import { FaGithub, FaNpm } from "react-icons/fa6"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function MainMenu() {
  return (
    <header className="sticky top-0 z-40 flex h-12 items-center gap-2 border-b border-border bg-background/80 px-3 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <SidebarTrigger />
      <Separator orientation="vertical" className="mx-1 h-5" />

      <Link href="/" className="flex items-center gap-2">
        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-primary text-[10px] font-black text-primary-foreground">
          N
        </span>
        <span className="font-mono text-xs tracking-wide text-muted-foreground">
          nextop / app
        </span>
      </Link>

      <div className="ml-auto flex items-center gap-2">
        <Link
          href="https://github.com/FlyingTurkman/nextop-app"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1.5")}
        >
          <FaGithub /> GitHub
        </Link>
        <Link
          href="https://www.npmjs.com/package/nextop-app"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1.5")}
        >
          <FaNpm /> NPM
        </Link>
      </div>
    </header>
  )
}
