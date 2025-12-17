"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PlusIcon } from "lucide-react"
import { useUser } from "@clerk/nextjs"
import Upper from "./_components/Upper"
import Aitools from "./_components/Aitools"

export default function DashboardPage() {
  const { user } = useUser()

  return (
    <div className="space-y-6">
        <Upper/>
        <Aitools/>
        
     
    </div>
  )
}
