"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Menu,
  LogOut,
  Home,
  Settings,
  BarChart3,
  Users,
  Bell,
  LifeBuoy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

/**
 * Props:
 * - onLogout?: () => void
 * - email?: string
 * - items?: { label: string; href: string; icon?: React.ComponentType<{className?: string}> }[]
 */
export default function SidebarLayout({ onLogout, email = "", items }: any) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navItems = items ?? [
    { label: "Dashboard", href: "/", icon: Home },
    { label: "Analytics", href: "/analytics", icon: BarChart3 },
    { label: "Users", href: "/users", icon: Users },
    { label: "Notifications", href: "/notifications", icon: Bell },
    { label: "Settings", href: "/settings", icon: Settings },
  ];

  // Close mobile sheet when route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b">
        <div className="mx-auto flex h-14 max-w-screen-2xl items-center gap-3 px-4">
          {/* Mobile menu trigger */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="size-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-80">
              <SheetHeader className="px-4 py-3 text-left">
                <SheetTitle className="text-lg">Sentail AI 360</SheetTitle>
              </SheetHeader>
              <MobileSidebar
                email={email}
                items={navItems}
                onLogout={onLogout}
              />
            </SheetContent>
          </Sheet>

          {/* Brand */}
          <Link href="/" className="font-semibold tracking-tight">
            Sentail AI 360
          </Link>

          <div className="ml-auto flex items-center gap-2">
            {/* User chip */}
            <UserChip email={email} />
            <Button variant="outline" size="sm" onClick={onLogout}>
              <LogOut className="mr-2 size-4" /> Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Layout with Desktop Sidebar */}
      <div className="mx-auto grid max-w-screen-2xl grid-cols-1 md:grid-cols-[240px_1fr]">
        {/* Desktop sidebar */}
        <aside className="hidden md:block border-r bg-white">
          <DesktopSidebar email={email} items={navItems} onLogout={onLogout} />
        </aside>

        {/* Main content area */}
        <main className="min-h-[calc(100vh-56px)] p-4 md:p-6">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h1 className="text-xl font-semibold">Your content</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Replace this with your page content.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

function DesktopSidebar({ email, items, onLogout }: any) {
  const pathname = usePathname();
  return (
    <div className="flex h-[calc(100vh-56px)] flex-col">
      <div className="p-4">
        <UserCard email={email} />
      </div>
      <Separator />
      <ScrollArea className="flex-1">
        <nav className="p-2">
          {items.map((it: any) => (
            <SidebarLink
              key={it.href}
              href={it.href}
              icon={it.icon}
              active={pathname === it.href}
            >
              {it.label}
            </SidebarLink>
          ))}
        </nav>
      </ScrollArea>
      <Separator />
      <div className="p-3">
        <Button
          variant="ghost"
          className="w-full justify-start"
          onClick={onLogout}
        >
          <LogOut className="mr-2 size-4" /> Logout
        </Button>
      </div>
    </div>
  );
}

function MobileSidebar({ email, items, onLogout }: any) {
  const pathname = usePathname();
  return (
    <div className="flex h-full flex-col">
      <div className="px-4 pb-3 pt-1">
        <UserCard email={email} compact />
      </div>
      <Separator />
      <ScrollArea className="flex-1">
        <nav className="p-2">
          {items.map((it: any) => (
            <SidebarLink
              key={it.href}
              href={it.href}
              icon={it.icon}
              active={pathname === it.href}
            >
              {it.label}
            </SidebarLink>
          ))}
        </nav>
      </ScrollArea>
      <Separator />
      <div className="p-3">
        <Button
          variant="ghost"
          className="w-full justify-start"
          onClick={onLogout}
        >
          <LogOut className="mr-2 size-4" /> Logout
        </Button>
      </div>
    </div>
  );
}

function UserChip({ email }: { email?: string }) {
  const initials = (email || "U").slice(0, 2).toUpperCase();
  return (
    <div className="flex items-center gap-2 rounded-full border px-2 py-1">
      <Avatar className="size-6">
        <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
      </Avatar>
      <span className="hidden text-sm md:inline-block max-w-[180px] truncate">
        {email || "Guest"}
      </span>
    </div>
  );
}

function UserCard({
  email,
  compact = false,
}: {
  email?: string,
  compact?: boolean,
}) {
  const initials = (email || "U").slice(0, 2).toUpperCase();
  return (
    <div className="flex items-center gap-3">
      <Avatar className={compact ? "size-7" : "size-9"}>
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p className="text-sm font-medium leading-none truncate">
          {email || "Guest"}
        </p>
        <p className="text-xs text-muted-foreground truncate">
          Multi-tenant Admin
        </p>
      </div>
    </div>
  );
}

function SidebarLink({ href, icon: Icon, active, children }: any) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors ${
        active ? "bg-accent text-accent-foreground" : "text-muted-foreground"
      }`}
    >
      {Icon ? <Icon className="size-4" /> : null}
      <span className="truncate">{children}</span>
    </Link>
  );
}
