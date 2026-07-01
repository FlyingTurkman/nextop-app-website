'use client'

import Link from "next/link"
import { useParams, usePathname, useRouter } from "next/navigation"
import { LuChevronDown, LuCheck } from "react-icons/lu"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import {
  getLatestVersion,
  getVersionByVersionPath,
  versions,
} from "@/lib/src/versions"
import { getMinVersionLabel, isNavItemAvailable, navGroups } from "@/lib/src/nav"

export default function LayoutSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const params = useParams()

  const versionPath = params?.versionPath?.toString()
  // On routes without a version segment (e.g. the home page) fall back to the
  // latest version so the selector and nav links still point somewhere valid.
  const version = getVersionByVersionPath(versionPath) ?? getLatestVersion() ?? null

  const base = version ? `/${version.path}` : ""

  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="justify-between font-medium">
                  <span>
                    Version{" "}
                    <span className="text-primary">{version?.name ?? "—"}</span>
                  </span>
                  <LuChevronDown />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-(--radix-popper-anchor-width)">
                {[...versions]
                  .sort((a, b) => b.id - a.id)
                  .map((v) => (
                    <DropdownMenuItem
                      key={v.id}
                      className="justify-between"
                      onSelect={() => {
                        // When already inside a versioned route, swap the version
                        // segment in place; otherwise jump to the version's intro.
                        if (version && pathname.includes(`/${version.path}`)) {
                          router.push(pathname.replace(version.path, v.path))
                        } else {
                          router.push(`/${v.path}`)
                        }
                      }}
                    >
                      {v.name}
                      {version?.path === v.path ? (
                        <LuCheck className="text-primary" />
                      ) : null}
                    </DropdownMenuItem>
                  ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <Separator />

      <SidebarContent>
        {navGroups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const href = `${base}${item.href}`
                  const isActive =
                    item.href === ""
                      ? pathname === base
                      : pathname === href
                  const available = version
                    ? isNavItemAvailable(item, version.id)
                    : true

                  if (!available) {
                    const minVersion = getMinVersionLabel(item)
                    return (
                      <SidebarMenuItem key={item.title}>
                        <div className="flex flex-col gap-1">
                          <SidebarMenuButton disabled className="cursor-not-allowed">
                            {item.title}
                          </SidebarMenuButton>
                          {minVersion ? (
                            <Badge variant="outline" className="ml-2 w-fit text-[10px]">
                              Requires v{minVersion}+
                            </Badge>
                          ) : null}
                        </div>
                      </SidebarMenuItem>
                    )
                  }

                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild isActive={isActive}>
                        <Link href={href}>{item.title}</Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  )
}
