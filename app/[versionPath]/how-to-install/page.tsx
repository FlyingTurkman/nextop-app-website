import { notFound } from "next/navigation"
import HowToInstall from "@/components/how-to-install/HowToInstall.mdx"
import { getVersionByVersionPath } from "@/lib/src/versions"

export default async function Page({
  params,
}: {
  params: Promise<{ versionPath: string }>
}) {
  const { versionPath } = await params
  const version = getVersionByVersionPath(versionPath)

  if (!version) notFound()

  return <HowToInstall />
}
