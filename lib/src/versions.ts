import { Version } from "@/types"

export const versions: Version[] = [
  {
    id: 0,
    name: "1.0.0",
    path: "1-0-0",
  },
  {
    id: 1,
    name: "1.1.1",
    path: "1-1-1",
  },
  {
    id: 2,
    name: "2.0.0",
    path: "2-0-0",
  },
]

export function getLatestVersion(): Version | undefined {
  const sortedVersions = [...versions].sort((a, b) => b.id - a.id)
  return sortedVersions[0]
}

export function isValidVersion(versionPath: string): boolean {
  return versions.some((v) => v.path === versionPath)
}

export function getVersionByVersionPath(versionPath?: string): Version | null {
  if (!versionPath) return null
  return versions.find((v) => v.path === versionPath) ?? null
}
