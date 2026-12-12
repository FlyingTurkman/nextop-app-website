import type { ComponentType } from "react"
import { notFound } from "next/navigation"
import HowToInstall from "@/components/how-to-install/HowToInstall.mdx"
import HowToInstallV200 from "@/components/how-to-install/HowToInstallV200.mdx"
import { getVersionByVersionPath } from "@/lib/src/versions"

// Version id → install guide. Versions not listed use the 1.x guide.
const guides: Record<number, ComponentType> = { 2: HowToInstallV200 }

export default async function Page({
  params,
}: {
  params: Promise<{ versionPath: string }>
}) {
  const { versionPath } = await params
  const version = getVersionByVersionPath(versionPath)

  if (!version) notFound()

  const Guide = guides[version.id] ?? HowToInstall
  return <Guide />
}
