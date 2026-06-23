// Documentation navigation map. `href` is the sub-path appended after `/<versionPath>`.
// Shared by the sidebar and the docs index page so they never drift.

export type NavItem = {
  title: string
  href: string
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
    label: "Hooks",
    items: [
      { title: "useFs", href: "/docs/use-fs" },
      { title: "useWindow", href: "/docs/use-window" },
      { title: "useNotification", href: "/docs/use-notification" },
      { title: "useClipboard", href: "/docs/use-clipboard" },
      { title: "useShell", href: "/docs/use-shell" },
      { title: "useSecureStore", href: "/docs/use-secure-store" },
      { title: "useMenu", href: "/docs/use-menu" },
    ],
  },
  {
    label: "Components",
    items: [
      { title: "<Link>", href: "/docs/link" },
      { title: "<VirtualList>", href: "/docs/virtual-list" },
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
