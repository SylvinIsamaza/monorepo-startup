"use client"
import '../globals.css';
import { Sidebar, SidebarItem } from "@repo/ui/sidebar"
import { Navbar } from "@repo/ui/navbar"
import { useState } from "react"
import { useTranslations, useLocale } from "next-intl"
import { Link, useRouter, usePathname } from "../i18n/routing"
import { routing } from "../i18n/routing"
import {
  BarChart3,
  FileText,
  Building,
  Settings,
  PieChart,
  Shield,
  MessageSquare,
  Home
} from "lucide-react"



interface LayoutWrapperProps {
  children: React.ReactNode
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  const [activeItem, setActiveItem] = useState("dashboard")
  const t = useTranslations("common")
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const handleLocaleChange = (newLocale: string) => {
    router.push(pathname, { locale: newLocale })
  }

  const sidebarItems: SidebarItem[] = [
    { id: "dashboard", label: t("sidebar.dashboard"), icon: Home, href: "/dashboard" },
    { id: "tableau", label: t("sidebar.tableau"), icon: BarChart3, href: "/tableau" },
    { id: "land-registration", label: t("sidebar.landRegistration"), icon: FileText, href: "/land-registration" },
    { id: "land-transfer", label: t("sidebar.landTransfer"), icon: Building, href: "/land-transfer" },
    { id: "modification", label: t("sidebar.modification"), icon: Settings, href: "/modification" },
    { id: "land-tax", label: t("sidebar.landTax"), icon: PieChart, href: "/land-tax" },
    { id: "conflict", label: t("sidebar.conflict"), icon: Shield, href: "/conflict" },
    { id: "communication", label: t("sidebar.communication"), icon: MessageSquare, href: "/communication" },
  ]

  return (
    <div className="flex max-w-[100vw] overflow-hidden  h-screen">
      <Sidebar
        items={sidebarItems}
        activeItem={activeItem}
        onItemClick={(item) => setActiveItem(item.id)}
        LinkComponent={Link}
      />
      <div className="flex-1  flex flex-col">
        <Navbar
          title={t("sidebar.dashboard")}
          onSearch={(query) => console.log(query)}
          locales={[...routing.locales]}
          currentLocale={locale}
          onLocaleChange={handleLocaleChange}
        />
        <main className="flex-1 px-[20px] overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}