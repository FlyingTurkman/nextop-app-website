import Link from "next/link"
import { notFound } from "next/navigation"
import { LuArrowRight } from "react-icons/lu"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getVersionByVersionPath } from "@/lib/src/versions"
import { getMinVersionLabel, isNavItemAvailable, navGroups } from "@/lib/src/nav"

export default async function Page({
  params,
}: {
  params: Promise<{ versionPath: string }>
}) {
  const { versionPath } = await params
  const version = getVersionByVersionPath(versionPath)
  if (!version) notFound()

  const base = `/${version.path}`

  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
        Documentation
      </h1>
      <p className="mt-3 text-muted-foreground">
        Everything you need to build desktop apps with NextOP{" "}
        <span className="text-primary">{version.name}</span>.
      </p>

      <div className="mt-8 space-y-8">
        {navGroups.map((group) => (
          <section key={group.label}>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              {group.label}
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {group.items.map((item) => {
                const available = isNavItemAvailable(item, version.id)

                if (!available) {
                  const minVersion = getMinVersionLabel(item)
                  return (
                    <Card key={item.title} className="opacity-50">
                      <CardHeader className="flex-row items-center justify-between space-y-0 py-4">
                        <div className="flex flex-col gap-1.5">
                          <CardTitle className="text-base font-medium">
                            {item.title}
                          </CardTitle>
                          {minVersion ? (
                            <Badge variant="outline" className="w-fit text-[10px]">
                              Requires v{minVersion}+
                            </Badge>
                          ) : null}
                        </div>
                      </CardHeader>
                    </Card>
                  )
                }

                return (
                  <Link key={item.title} href={`${base}${item.href}`} className="group">
                    <Card className="transition hover:border-primary/50">
                      <CardHeader className="flex-row items-center justify-between space-y-0 py-4">
                        <CardTitle className="text-base font-medium">
                          {item.title}
                        </CardTitle>
                        <LuArrowRight className="text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
                      </CardHeader>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
