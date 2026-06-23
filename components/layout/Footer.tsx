import Link from "next/link"
import { FaGithub, FaNpm } from "react-icons/fa6"
import { getLatestVersion } from "@/lib/src/versions"

const productLinks = [
  { label: "Documentation", href: "/docs" },
  { label: "Installation", href: "/how-to-install" },
  { label: "CLI", href: "/docs/cli" },
  { label: "Security", href: "/docs/security" },
]

const resourceLinks = [
  { label: "GitHub", href: "https://github.com/FlyingTurkman/nextop-app", external: true },
  { label: "npm", href: "https://www.npmjs.com/package/nextop-app", external: true },
  { label: "create-nextop-app", href: "https://www.npmjs.com/package/create-nextop-app", external: true },
]

export default function Footer() {
  const latest = getLatestVersion()
  const base = latest ? `/${latest.path}` : ""
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 mt-auto border-t border-border bg-background/60">
      <div className="mx-auto w-full max-w-5xl px-5 py-12">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-xs font-black text-primary-foreground">
                N
              </span>
              <span className="text-sm font-semibold tracking-tight">NextOP</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The fullstack React framework for the desktop. Real Next.js on the
              inside, a native Electron shell on the outside.
            </p>
            {latest ? (
              <span className="mt-4 inline-flex items-center rounded-full border border-border bg-card/40 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                v{latest.name}
              </span>
            ) : null}
          </div>

          {/* Product */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Product
            </h3>
            <ul className="mt-3 space-y-2">
              {productLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={`${base}${item.href}`}
                    className="text-sm text-muted-foreground transition hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Resources
            </h3>
            <ul className="mt-3 space-y-2">
              {resourceLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {year} NextOP. Built with Next.js & Electron.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground">
              Developed by{" "}
              <Link
                href="https://github.com/FlyingTurkman"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground transition hover:text-primary"
              >
                FlyingTurkman
              </Link>
            </span>
            <Link
              href="https://github.com/FlyingTurkman/nextop-app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted-foreground transition hover:text-foreground"
            >
              <FaGithub size={18} />
            </Link>
            <Link
              href="https://www.npmjs.com/package/nextop-app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="npm"
              className="text-muted-foreground transition hover:text-foreground"
            >
              <FaNpm size={20} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
