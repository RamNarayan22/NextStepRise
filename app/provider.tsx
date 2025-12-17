// app/provider.tsx
"use client"

import { SidebarProvider } from "@/components/ui/sidebar"
import { useUser } from "@clerk/nextjs"
import { useRouter } from "next/navigation"
import { ReactNode, useEffect } from "react"

interface ProviderProps {
  children: ReactNode
}

export default function Provider({ children }: ProviderProps) {
  const { isLoaded, isSignedIn } = useUser()
  const router = useRouter()

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push('/sign-in')
    }
  }, [isLoaded, isSignedIn, router])

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    )
  }

  return <SidebarProvider>{children}</SidebarProvider>
}