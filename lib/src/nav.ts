// Documentation navigation map. `href` is the sub-path appended after `/<versionPath>`.
// Shared by the sidebar and the docs index page so they never drift.

import { versions } from "@/lib/src/versions"

export type NavItem = {
  title: string
  href: string
  // Version `id` this item was introduced in. Omitted = available since the first version.
  sinceVersionId?: number
}

export type NavGroup = {
  label: string
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    label: "Getting Started",
    items: [
      { title: "Introduction", href: "" },
      { title: "What's new in 2.0", href: "/docs/whats-new", sinceVersionId: 2 },
      { title: "Installation", href: "/how-to-install" },
      { title: "CLI", href: "/docs/cli" },
    ],
  },
  {
    label: "Core Concepts",
    items: [
      { title: "Architecture", href: "/docs/architecture" },
      { title: "Security Model", href: "/docs/security" },
      { title: "Monorepo Layout", href: "/docs/monorepo" },
    ],
  },
  {
    label: "App Framework",
    items: [
      { title: "nextop.config.ts", href: "/docs/nextop-config", sinceVersionId: 2 },
      { title: "Commands", href: "/docs/commands", sinceVersionId: 2 },
      { title: "Server-side Access", href: "/docs/server", sinceVersionId: 2 },
      { title: "Capabilities", href: "/docs/capabilities", sinceVersionId: 2 },
      { title: "Runtime", href: "/docs/runtime", sinceVersionId: 2 },
      { title: "Plugins", href: "/docs/plugins", sinceVersionId: 2 },
      { title: "Testing", href: "/docs/testing", sinceVersionId: 2 },
      { title: "Distribution", href: "/docs/distribution", sinceVersionId: 2 },
    ],
  },
  {
    label: "Hooks",
    items: [
      { title: "useFs", href: "/docs/use-fs" },
      { title: "useWindow", href: "/docs/use-window" },
      { title: "useNotification", href: "/docs/use-notification" },
      { title: "useClipboard", href: "/docs/use-clipboard" },
      { title: "useShell", href: "/docs/use-shell" },
      { title: "useSecureStore", href: "/docs/use-secure-store" },
      { title: "useSocket", href: "/docs/use-socket", sinceVersionId: 1 },
      { title: "useMenu", href: "/docs/use-menu" },
      { title: "useDialog", href: "/docs/use-dialog", sinceVersionId: 1 },
      { title: "useTray", href: "/docs/use-tray", sinceVersionId: 1 },
      { title: "useGlobalShortcut", href: "/docs/use-global-shortcut", sinceVersionId: 1 },
      { title: "useStore", href: "/docs/use-store", sinceVersionId: 1 },
      { title: "useDeepLink", href: "/docs/use-deep-link", sinceVersionId: 2 },
      { title: "useUpdater", href: "/docs/use-updater", sinceVersionId: 2 },
    ],
  },
  {
    label: "Components",
    items: [
      { title: "<Link>", href: "/docs/link" },
      { title: "<VirtualList>", href: "/docs/virtual-list" },
      { title: "<TitleBar>", href: "/docs/title-bar", sinceVersionId: 2 },
    ],
  },
  {
    label: "Reference",
    items: [
      { title: "registerNextOP", href: "/docs/register-nextop" },
      { title: "Package Exports", href: "/docs/exports" },
      { title: "IPC Channels", href: "/docs/ipc" },
      { title: "window.desktop typing", href: "/docs/window-desktop" },
      { title: "FAQ & Gotchas", href: "/docs/faq" },
    ],
  },
]

// A version's `id` increases with release order (see lib/src/versions.ts), so a simple
// numeric comparison tells us whether `item` shipped by the time `versionId` was released.
export function isNavItemAvailable(item: NavItem, versionId: number): boolean {
  return item.sinceVersionId === undefined || versionId >= item.sinceVersionId
}

export function getMinVersionLabel(item: NavItem): string | null {
  if (item.sinceVersionId === undefined) return null
  return versions.find((v) => v.id === item.sinceVersionId)?.name ?? null
}
