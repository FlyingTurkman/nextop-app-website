import { ReactNode } from "react"
import { redirect } from "next/navigation"
import { getLatestVersion, isValidVersion } from "@/lib/src/versions"

export default async function VersionLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ versionPath: string }>
}) {
  const { versionPath } = await params

  if (!versionPath || !isValidVersion(versionPath)) {
    const latest = getLatestVersion()
    if (latest) redirect(`/${latest.path}`)
  }

  return <div className="mx-auto w-full max-w-3xl px-5 py-10">{children}</div>
}
