import type React from "react"
import { cn } from "@/lib/utils"

interface RTLWrapperProps {
  isRTL: boolean
  children: React.ReactNode
  className?: string
}

export function RTLWrapper({ isRTL, children, className }: RTLWrapperProps) {
  return (
    <div dir={isRTL ? "rtl" : "ltr"} className={cn(isRTL && "text-right", className)}>
      {children}
    </div>
  )
}
