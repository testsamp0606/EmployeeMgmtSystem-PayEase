"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarContent
} from "@/components/ui/sidebar"
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  FileText,
  LineChart,
  ShieldAlert,
  Settings,
  CircleDollarSign,
  Briefcase
} from "lucide-react"

const menuItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/employees", label: "Employees", icon: Users },
  { href: "/dashboard/attendance", label: "Attendance", icon: CalendarCheck },
  { href: "/dashboard/payroll", label: "Payroll", icon: FileText },
  { href: "/dashboard/reports", label: "Reports", icon: LineChart },
  { href: "/dashboard/fraud-detection", label: "Fraud Detection", icon: ShieldAlert },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
]

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
            <Briefcase className="w-8 h-8 text-primary" />
            <h2 className="text-xl font-semibold text-primary">PayEase</h2>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label, side: "right", align: "center" }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <div className="text-xs text-muted-foreground p-2">
            &copy; 2024 PayEase Inc.
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
