import React from "react";
import { cn } from "@repo/tailwind-config/lib";

export interface SidebarItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
}

interface SidebarProps {
  items: SidebarItem[];
  activeItem?: string;
  onItemClick?: (item: SidebarItem) => void;
  className?: string;
  LinkComponent?: React.ComponentType<any>;
}

export function Sidebar({
  items,
  activeItem,
  onItemClick,
  className,
  LinkComponent,
}: SidebarProps) {
  const Link = LinkComponent || "a";

  return (
    <div
      className={cn(
        "w-64 bg-app-primary-120 text-white h-screen flex flex-col",
        className
      )}
    >
      <div className="p-6 border-b border-brand-400">
        <div className="flex items-center gap-3">
          <img
            width={44}
            height={44}
            src="/logo.svg"
            alt="logo"
            className="w-[44px] h-[44px]"
          />
          <div>
            <h1 className="font-semibold text-lg">app</h1>
            <p className="text-brand-100 text-sm">Land Officer</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 gap-[12px]  flex items-center flex-col py-4">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;

          return (
            <Link
              href={item.href}
              key={item.id}
              onClick={() => onItemClick?.(item)}
              className={cn(
                "w-[calc(100%-20px)] cursor-pointer flex items-center gap-3 px-6 py-3 text-left hover:bg-brand-700 rounded-[12px] transition-colors",
                isActive && "bg-brand-700  rounded-[12px]"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
