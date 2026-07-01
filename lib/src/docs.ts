import type { ComponentType } from "react"

import Cli from "@/components/docs/cli/Cli.mdx"
import Architecture from "@/components/docs/architecture/Architecture.mdx"
import ArchitectureV110 from "@/components/docs/architecture/ArchitectureV110.mdx"
import Security from "@/components/docs/security/Security.mdx"
import Monorepo from "@/components/docs/monorepo/Monorepo.mdx"
import RegisterNextOP from "@/components/docs/register-nextop/RegisterNextOP.mdx"
import UseFs from "@/components/docs/use-fs/UseFs.mdx"
import UseWindow from "@/components/docs/use-window/UseWindow.mdx"
import UseNotification from "@/components/docs/use-notification/UseNotification.mdx"
import UseClipboard from "@/components/docs/use-clipboard/UseClipboard.mdx"
import UseShell from "@/components/docs/use-shell/UseShell.mdx"
import UseSecureStore from "@/components/docs/use-secure-store/UseSecureStore.mdx"
import UseSocket from "@/components/docs/use-socket/UseSocket.mdx"
import UseMenu from "@/components/docs/use-menu/UseMenu.mdx"
import UseDialog from "@/components/docs/use-dialog/UseDialog.mdx"
import UseTray from "@/components/docs/use-tray/UseTray.mdx"
import UseGlobalShortcut from "@/components/docs/use-global-shortcut/UseGlobalShortcut.mdx"
import UseStore from "@/components/docs/use-store/UseStore.mdx"
import LinkDoc from "@/components/docs/link/LinkDoc.mdx"
import VirtualList from "@/components/docs/virtual-list/VirtualList.mdx"
import Exports from "@/components/docs/exports/Exports.mdx"
import ExportsV110 from "@/components/docs/exports/ExportsV110.mdx"
import Ipc from "@/components/docs/ipc/Ipc.mdx"
import IpcV110 from "@/components/docs/ipc/IpcV110.mdx"
import WindowDesktop from "@/components/docs/window-desktop/WindowDesktop.mdx"
import WindowDesktopV110 from "@/components/docs/window-desktop/WindowDesktopV110.mdx"
import Faq from "@/components/docs/faq/Faq.mdx"
import FaqV110 from "@/components/docs/faq/FaqV110.mdx"

type DocPage = {
  versionId: number[]
  component: ComponentType
}

type Doc = {
  docPath: string
  docPages: DocPage[]
}

// Version ids: 0 = 1.0.0, 1 = 1.1.0 (see lib/src/versions.ts).
// Docs unchanged between the two versions target both ids with the same component.
const ALL = [0, 1]

export const docs: Doc[] = [
  { docPath: "cli", docPages: [{ versionId: ALL, component: Cli }] },
  {
    docPath: "architecture",
    docPages: [
      { versionId: [0], component: Architecture },
      { versionId: [1], component: ArchitectureV110 },
    ],
  },
  { docPath: "security", docPages: [{ versionId: ALL, component: Security }] },
  { docPath: "monorepo", docPages: [{ versionId: ALL, component: Monorepo }] },
  { docPath: "register-nextop", docPages: [{ versionId: ALL, component: RegisterNextOP }] },
  { docPath: "use-fs", docPages: [{ versionId: ALL, component: UseFs }] },
  { docPath: "use-window", docPages: [{ versionId: ALL, component: UseWindow }] },
  { docPath: "use-notification", docPages: [{ versionId: ALL, component: UseNotification }] },
  { docPath: "use-clipboard", docPages: [{ versionId: ALL, component: UseClipboard }] },
  { docPath: "use-shell", docPages: [{ versionId: ALL, component: UseShell }] },
  { docPath: "use-secure-store", docPages: [{ versionId: ALL, component: UseSecureStore }] },
  { docPath: "use-socket", docPages: [{ versionId: [1], component: UseSocket }] },
  { docPath: "use-menu", docPages: [{ versionId: ALL, component: UseMenu }] },
  { docPath: "use-dialog", docPages: [{ versionId: [1], component: UseDialog }] },
  { docPath: "use-tray", docPages: [{ versionId: [1], component: UseTray }] },
  { docPath: "use-global-shortcut", docPages: [{ versionId: [1], component: UseGlobalShortcut }] },
  { docPath: "use-store", docPages: [{ versionId: [1], component: UseStore }] },
  { docPath: "link", docPages: [{ versionId: ALL, component: LinkDoc }] },
  { docPath: "virtual-list", docPages: [{ versionId: ALL, component: VirtualList }] },
  {
    docPath: "exports",
    docPages: [
      { versionId: [0], component: Exports },
      { versionId: [1], component: ExportsV110 },
    ],
  },
  {
    docPath: "ipc",
    docPages: [
      { versionId: [0], component: Ipc },
      { versionId: [1], component: IpcV110 },
    ],
  },
  {
    docPath: "window-desktop",
    docPages: [
      { versionId: [0], component: WindowDesktop },
      { versionId: [1], component: WindowDesktopV110 },
    ],
  },
  {
    docPath: "faq",
    docPages: [
      { versionId: [0], component: Faq },
      { versionId: [1], component: FaqV110 },
    ],
  },
]

export function getDocPage(versionId: number, docPath: string): DocPage | null {
  const doc = docs.find((d) => d.docPath === docPath)
  if (!doc) return null

  const docPage = doc.docPages.find((p) => p.versionId.includes(versionId))
  return docPage ?? null
}
