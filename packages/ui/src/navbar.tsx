import React, { useState } from "react"
import { cn } from "@repo/tailwind-config/lib"
import { Search, Bell, ChevronDown, Globe } from "lucide-react"
import { useTranslations } from "next-intl"

interface NavbarProps {
  title: string
  userName?: string
  userRole?: string
  onSearch?: (query: string) => void
  onNotificationClick?: () => void
  locales?: string[]
  currentLocale?: string
  onLocaleChange?: (locale: string) => void
  className?: string
}

export function Navbar({
  title,
  userName = "Muhindo Jacques",
  userRole = "Managing Senior",
  onSearch,
  onNotificationClick,
  locales = [],
  currentLocale = "fr",
  onLocaleChange,
  className
}: NavbarProps) {
  const t = useTranslations("common");
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);

  return (
    <div className={cn("bg-white border-b border-neutral-200 px-6 py-4", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-[14px] font-[500] text-brand-500">{title}</h1>
        </div>

          <div className="relative flex-1 max-w-[440px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder={t("navbar.searchPlaceholder")}
              className="pl-10 pr-4 py-2 border flex-1 w-full border-[#E5E5E7] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              onChange={(e) => onSearch?.(e.target.value)}
            />
          </div>
        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          {locales.length > 1 && (
            <div className="relative">
              <button
                onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}
                className="flex items-center gap-2 cursor-pointer hover:bg-neutral-200 p-2 border border-[#E5E5E7] rounded-[8px] text-gray-500 hover:text-gray-700 transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span className="text-sm uppercase">{currentLocale}</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {isLanguageMenuOpen && (
                <div className="absolute right-0 mt-1 w-32 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                  {locales.map((locale) => (
                    <button
                      key={locale}
                      onClick={() => {
                        onLocaleChange?.(locale);
                        setIsLanguageMenuOpen(false);
                      }}
                      className={cn(
                        "w-full text-left px-3 py-2 text-sm hover:bg-gray-50 first:rounded-t-md last:rounded-b-md",
                        locale === currentLocale && "bg-gray-100 font-medium"
                      )}
                    >
                      {t(`languages.${locale}`)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <button
            onClick={onNotificationClick}
            className="relative cursor-pointer hover:bg-neutral-200 p-2 border border-[#E5E5E7] rounded-[8px] text-gray-500 hover:text-gray-700 transition-colors"
          >
            <Bell className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
           {/* eslint-disable-next-line @next/next/no-img-element */}
           <img src="/profile.jpg" alt="profile" className="w-[40px] h-[40px] rounded-full object-cover" />
            <div className="text-sm">
              <p className="font-medium text-[#323539] text-[14px]">{userName}</p>
              <p className="text-gray-500">{userRole}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}