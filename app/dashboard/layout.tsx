"use client"

import { Button } from "@/components/ui/button"
import { UserButton } from "@clerk/nextjs"
import { LayoutDashboard, Settings, Users, BarChart2, Menu, ChevronLeft } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My History', href: '/dashboard/history', icon: BarChart2 },
    { name: 'Billing', href: '/dashboard/billing', icon: Users },
    { name: 'My Profile', href: '/dashboard/profile', icon: Settings },
  ]

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <div
        className={`
          hidden md:flex md:flex-col border-r bg-background dark:bg-gray-900 dark:border-gray-700
          transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'w-64' : 'w-20'}
        `}
        data-sidebar="main"
      >
        <div className="flex h-full flex-col">
          {/* Sidebar Header */}
          <div className="flex h-16 items-center justify-between border-b px-4 dark:border-gray-700">
            {sidebarOpen && (
              <h1 className="text-xl font-bold hidden md:block" style={{ fontFamily: 'Prague, serif' }}>NextStepRise</h1>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hidden md:flex ml-auto"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <ChevronLeft className={`h-5 w-5 transition-transform duration-300 ${!sidebarOpen ? 'rotate-180' : ''}`} />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto p-2">
            {navItems.map((item) => (
              <Button
                key={item.href}
                asChild
                variant={pathname === item.href ? "secondary" : "ghost"}
                className={`${sidebarOpen ? 'w-full justify-start' : 'w-full justify-center'} transition-all duration-300`}
                title={!sidebarOpen ? item.name : ''}
              >
                <Link href={item.href} className={`${sidebarOpen ? 'gap-2' : 'gap-0'}`}>
                  <item.icon className="h-4 w-4 flex-shrink-0" />
                  {sidebarOpen && <span className="hidden md:inline">{item.name}</span>}
                </Link>
              </Button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="sticky top-0 z-40 flex h-16 items-center border-b bg-background dark:bg-gray-900 dark:border-gray-700 px-4">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 md:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <h1 className="text-lg font-semibold md:hidden" style={{ fontFamily: 'Prague, serif' }}>NextStepRise</h1>
          </div>
          <div className="ml-auto">
            <UserButton afterSignOutUrl="/" />
          </div>
        </header>

        {/* Page Content */}
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
      </div>
    </div>
  )
}