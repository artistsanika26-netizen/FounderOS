"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Code2, Home, Layers3, LayoutDashboard, Lightbulb, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Home", icon: Home },
  { href: "/idea", label: "Idea", icon: Lightbulb },
  { href: "/analyst", label: "Analyst", icon: BarChart3 },
  { href: "/architect", label: "Architect", icon: Layers3 },
  { href: "/builder", label: "Builder", icon: Code2 },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-background/78 backdrop-blur-xl">
        <div className="container flex h-[72px] items-center gap-4">
          <Link href="/" className="flex min-w-fit items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="font-semibold">FounderOS × Codex</span>
          </Link>
          <nav className="ml-auto flex max-w-full gap-1 overflow-x-auto rounded-lg border border-white/10 bg-white/[0.03] p-1">
            {nav.map((item) => {
              const active =
                item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex h-9 min-w-fit items-center gap-2 rounded-md px-3 text-sm text-muted-foreground transition hover:bg-white/[0.07] hover:text-foreground",
                    active && "bg-white/10 text-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
