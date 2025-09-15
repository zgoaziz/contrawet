"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FileText } from "lucide-react"

export function Header() {
  return (
    <header className="w-full px-5 py-4 flex justify-between items-center bg-transparent backdrop-blur-sm">
      <div className="flex items-center">
        <FileText className="h-8 w-8 text-primary mr-2" />
        <h1 className="text-xl font-bold text-foreground">Contract Manager</h1>
      </div>
      <div className="flex items-center gap-4">
        <Link href="/login">
          <Button variant="outline" className="bg-transparent">
            Sign In
          </Button>
        </Link>
        <Link href="/register">
          <Button>Get Started</Button>
        </Link>
      </div>
    </header>
  )
}
