import { Rocket } from "lucide-react"
import Link from "next/link"

import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

type LogoProps = {
  className?: string
  /** false면 아이콘만 표시 */
  showName?: boolean
}

/** 사이트 로고 — 클릭하면 홈으로 이동 */
export function Logo({ className, showName = true }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2 font-semibold", className)}
    >
      <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Rocket className="size-4" />
      </span>
      {showName && <span>{siteConfig.name}</span>}
    </Link>
  )
}
