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
import CliV200 from "@/components/docs/cli/CliV200.mdx"
import ArchitectureV200 from "@/components/docs/architecture/ArchitectureV200.mdx"
import SecurityV200 from "@/components/docs/security/SecurityV200.mdx"
import MonorepoV200 from "@/components/docs/monorepo/MonorepoV200.mdx"
import RegisterNextOPV200 from "@/components/docs/register-nextop/RegisterNextOPV200.mdx"
import UseTrayV200 from "@/components/docs/use-tray/UseTrayV200.mdx"
import LinkDocV200 from "@/components/docs/link/LinkDocV200.mdx"
import VirtualListV200 from "@/components/docs/virtual-list/VirtualListV200.mdx"
import ExportsV200 from "@/components/docs/exports/ExportsV200.mdx"
import IpcV200 from "@/components/docs/ipc/IpcV200.mdx"
import WindowDesktopV200 from "@/components/docs/window-desktop/WindowDesktopV200.mdx"
import FaqV200 from "@/components/docs/faq/FaqV200.mdx"
import WhatsNew from "@/components/docs/whats-new/WhatsNew.mdx"
import NextopConfig from "@/components/docs/nextop-config/NextopConfig.mdx"
import Commands from "@/components/docs/commands/Commands.mdx"
import Server from "@/components/docs/server/Server.mdx"
import Capabilities from "@/components/docs/capabilities/Capabilities.mdx"
import Runtime from "@/components/docs/runtime/Runtime.mdx"
import Plugins from "@/components/docs/plugins/Plugins.mdx"
import UseDeepLink from "@/components/docs/use-deep-link/UseDeepLink.mdx"
import UseUpdater from "@/components/docs/use-updater/UseUpdater.mdx"
import TitleBar from "@/components/docs/title-bar/TitleBar.mdx"
import Testing from "@/components/docs/testing/Testing.mdx"
import Distribution from "@/components/docs/distribution/Distribution.mdx"

type DocPage = {
  versionId: number[]
  component: ComponentType
}

type Doc = {
  docPath: string
  docPages: DocPage[]
}

// Version ids: 0 = 1.0.0, 1 = 1.1.1, 2 = 2.0.0 (see lib/src/versions.ts).
// Docs unchanged between versions target several ids with the same component.
const ALL = [0, 1, 2]
const V1 = [0, 1]

export const docs: Doc[] = [
  {
    docPath: "cli",
    docPages: [
      { versionId: V1, component: Cli },
      { versionId: [2], component: CliV200 },
    ],
  },
  {
    docPath: "architecture",
    docPages: [
      { versionId: [0], component: Architecture },
      { versionId: [1], component: ArchitectureV110 },
      { versionId: [2], component: ArchitectureV200 },
    ],
  },
  {
    docPath: "security",
    docPages: [
      { versionId: V1, component: Security },
      { versionId: [2], component: SecurityV200 },
    ],
  },
  {
    docPath: "monorepo",
    docPages: [
      { versionId: V1, component: Monorepo },
      { versionId: [2], component: MonorepoV200 },
    ],
  },
  {
    docPath: "register-nextop",
    docPages: [
      { versionId: V1, component: RegisterNextOP },
      { versionId: [2], component: RegisterNextOPV200 },
    ],
  },
  { docPath: "use-fs", docPages: [{ versionId: ALL, component: UseFs }] },
  { docPath: "use-window", docPages: [{ versionId: ALL, component: UseWindow }] },
  { docPath: "use-notification", docPages: [{ versionId: ALL, component: UseNotification }] },
  { docPath: "use-clipboard", docPages: [{ versionId: ALL, component: UseClipboard }] },
  { docPath: "use-shell", docPages: [{ versionId: ALL, component: UseShell }] },
  { docPath: "use-secure-store", docPages: [{ versionId: ALL, component: UseSecureStore }] },
  { docPath: "use-socket", docPages: [{ versionId: [1, 2], component: UseSocket }] },
  { docPath: "use-menu", docPages: [{ versionId: ALL, component: UseMenu }] },
  { docPath: "use-dialog", docPages: [{ versionId: [1, 2], component: UseDialog }] },
  {
    docPath: "use-tray",
    docPages: [
      { versionId: [1], component: UseTray },
      { versionId: [2], component: UseTrayV200 },
    ],
  },
  { docPath: "use-global-shortcut", docPages: [{ versionId: [1, 2], component: UseGlobalShortcut }] },
  { docPath: "use-store", docPages: [{ versionId: [1, 2], component: UseStore }] },
  {
    docPath: "link",
    docPages: [
      { versionId: V1, component: LinkDoc },
      { versionId: [2], component: LinkDocV200 },
    ],
  },
  {
    docPath: "virtual-list",
    docPages: [
      { versionId: V1, component: VirtualList },
      { versionId: [2], component: VirtualListV200 },
    ],
  },
  {
    docPath: "exports",
    docPages: [
      { versionId: [0], component: Exports },
      { versionId: [1], component: ExportsV110 },
      { versionId: [2], component: ExportsV200 },
    ],
  },
  {
    docPath: "ipc",
    docPages: [
      { versionId: [0], component: Ipc },
      { versionId: [1], component: IpcV110 },
      { versionId: [2], component: IpcV200 },
    ],
  },
  {
    docPath: "window-desktop",
    docPages: [
      { versionId: [0], component: WindowDesktop },
      { versionId: [1], component: WindowDesktopV110 },
      { versionId: [2], component: WindowDesktopV200 },
    ],
  },
  {
    docPath: "faq",
    docPages: [
      { versionId: [0], component: Faq },
      { versionId: [1], component: FaqV110 },
      { versionId: [2], component: FaqV200 },
    ],
  },
  // 2.0-only pages
  { docPath: "whats-new", docPages: [{ versionId: [2], component: WhatsNew }] },
  { docPath: "nextop-config", docPages: [{ versionId: [2], component: NextopConfig }] },
  { docPath: "commands", docPages: [{ versionId: [2], component: Commands }] },
  { docPath: "server", docPages: [{ versionId: [2], component: Server }] },
  { docPath: "capabilities", docPages: [{ versionId: [2], component: Capabilities }] },
  { docPath: "runtime", docPages: [{ versionId: [2], component: Runtime }] },
  { docPath: "plugins", docPages: [{ versionId: [2], component: Plugins }] },
  { docPath: "use-deep-link", docPages: [{ versionId: [2], component: UseDeepLink }] },
  { docPath: "use-updater", docPages: [{ versionId: [2], component: UseUpdater }] },
  { docPath: "title-bar", docPages: [{ versionId: [2], component: TitleBar }] },
  { docPath: "testing", docPages: [{ versionId: [2], component: Testing }] },
  { docPath: "distribution", docPages: [{ versionId: [2], component: Distribution }] },
]

export function getDocPage(versionId: number, docPath: string): DocPage | null {
  const doc = docs.find((d) => d.docPath === docPath)
  if (!doc) return null

  const docPage = doc.docPages.find((p) => p.versionId.includes(versionId))
  return docPage ?? null
}
