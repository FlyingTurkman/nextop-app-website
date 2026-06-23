import type { ComponentType } from "react"

import Cli from "@/components/docs/cli/Cli.mdx"
import Architecture from "@/components/docs/architecture/Architecture.mdx"
import Security from "@/components/docs/security/Security.mdx"
import Monorepo from "@/components/docs/monorepo/Monorepo.mdx"
import RegisterNextOP from "@/components/docs/register-nextop/RegisterNextOP.mdx"
import UseFs from "@/components/docs/use-fs/UseFs.mdx"
import UseWindow from "@/components/docs/use-window/UseWindow.mdx"
import UseNotification from "@/components/docs/use-notification/UseNotification.mdx"
import UseClipboard from "@/components/docs/use-clipboard/UseClipboard.mdx"
import UseShell from "@/components/docs/use-shell/UseShell.mdx"
import UseSecureStore from "@/components/docs/use-secure-store/UseSecureStore.mdx"
import UseMenu from "@/components/docs/use-menu/UseMenu.mdx"
import LinkDoc from "@/components/docs/link/LinkDoc.mdx"
import VirtualList from "@/components/docs/virtual-list/VirtualList.mdx"
import Exports from "@/components/docs/exports/Exports.mdx"
import Ipc from "@/components/docs/ipc/Ipc.mdx"
import WindowDesktop from "@/components/docs/window-desktop/WindowDesktop.mdx"
import Faq from "@/components/docs/faq/Faq.mdx"

type DocPage = {
  versionId: number[]
  component: ComponentType
}

type Doc = {
  docPath: string
  docPages: DocPage[]
}

// Every doc currently targets version 0 (1.0.0). To ship a different page for a
// future version, add another { versionId, component } entry to a doc's docPages.
const ALL = [0]

export const docs: Doc[] = [
  { docPath: "cli", docPages: [{ versionId: ALL, component: Cli }] },
  { docPath: "architecture", docPages: [{ versionId: ALL, component: Architecture }] },
  { docPath: "security", docPages: [{ versionId: ALL, component: Security }] },
  { docPath: "monorepo", docPages: [{ versionId: ALL, component: Monorepo }] },
  { docPath: "register-nextop", docPages: [{ versionId: ALL, component: RegisterNextOP }] },
  { docPath: "use-fs", docPages: [{ versionId: ALL, component: UseFs }] },
  { docPath: "use-window", docPages: [{ versionId: ALL, component: UseWindow }] },
  { docPath: "use-notification", docPages: [{ versionId: ALL, component: UseNotification }] },
  { docPath: "use-clipboard", docPages: [{ versionId: ALL, component: UseClipboard }] },
  { docPath: "use-shell", docPages: [{ versionId: ALL, component: UseShell }] },
  { docPath: "use-secure-store", docPages: [{ versionId: ALL, component: UseSecureStore }] },
  { docPath: "use-menu", docPages: [{ versionId: ALL, component: UseMenu }] },
  { docPath: "link", docPages: [{ versionId: ALL, component: LinkDoc }] },
  { docPath: "virtual-list", docPages: [{ versionId: ALL, component: VirtualList }] },
  { docPath: "exports", docPages: [{ versionId: ALL, component: Exports }] },
  { docPath: "ipc", docPages: [{ versionId: ALL, component: Ipc }] },
  { docPath: "window-desktop", docPages: [{ versionId: ALL, component: WindowDesktop }] },
  { docPath: "faq", docPages: [{ versionId: ALL, component: Faq }] },
]

export function getDocPage(versionId: number, docPath: string): DocPage | null {
  const doc = docs.find((d) => d.docPath === docPath)
  if (!doc) return null

  const docPage = doc.docPages.find((p) => p.versionId.includes(versionId))
  return docPage ?? null
}
