import type { ComponentType } from "react"
import { notFound } from "next/navigation"
import Introduction from "@/components/mainPage/Introduction.mdx"
import IntroductionV200 from "@/components/mainPage/IntroductionV200.mdx"
import { getVersionByVersionPath } from "@/lib/src/versions"

// Version id → intro content. Versions not listed use the 1.x intro.
const intros: Record<number, ComponentType> = { 2: IntroductionV200 }

export default async function Page({
  params,
}: {
  params: Promise<{ versionPath: string }>
}) {
  const { versionPath } = await params
  const version = getVersionByVersionPath(versionPath)
  if (!version) notFound()

  const Intro = intros[version.id] ?? Introduction
  return <Intro />
}
