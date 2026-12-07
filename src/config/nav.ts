import {
  LayoutDashboard,
  type LucideIcon,
  Settings,
  ShoppingCart,
  Users,
} from "lucide-react"

/**
 * 대시보드 사이드바 메뉴 설정
 * 메뉴를 추가하려면 해당 그룹의 items 배열에 항목을 추가하세요.
 */

export type SidebarNavItem = {
  title: string
  href: string
  icon: LucideIcon
  /** 메뉴 오른쪽에 표시할 배지 (예: 새 알림 수) */
  badge?: string
}

export type SidebarNavGroup = {
  label: string
  items: SidebarNavItem[]
}

export const sidebarNav: SidebarNavGroup[] = [
  {
    label: "메인",
    items: [
      { title: "대시보드", href: "/dashboard", icon: LayoutDashboard },
      { title: "주문", href: "/dashboard#orders", icon: ShoppingCart, badge: "12" },
      { title: "고객", href: "/dashboard#customers", icon: Users },
    ],
  },
  {
    label: "계정",
    items: [{ title: "설정", href: "/settings", icon: Settings }],
  },
]

/** 브레드크럼에 표시할 경로별 이름 */
export const routeLabels: Record<string, string> = {
  dashboard: "대시보드",
  settings: "설정",
}
