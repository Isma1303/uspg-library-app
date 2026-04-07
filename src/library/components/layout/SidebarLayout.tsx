import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from "@/lib/utils"
import { 
  RiBook3Line, 
  RiUserLine, 
  RiPriceTag3Line, 
  RiExchangeLine, 
  RiDashboardLine,
  RiMenuFoldLine,
  RiMenuUnfoldLine,
  RiLogoutBoxRLine,
  RiSettings4Line
} from "@remixicon/react"
import { Button } from "@/components/ui/button"
import { UsersService } from "@/admin/services/users.service"
import { useAuthStore } from "@/system/shared/store/authStore"

interface SidebarItemProps {
  icon: typeof RiBook3Line
  label: string
  href: string
  active?: boolean
  collapsed?: boolean
  onClick?: () => void
}

const SidebarItem = ({ icon: Icon, label, href, active, collapsed, onClick }: SidebarItemProps) => {
  return (
    <Link
      to={href}
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group",
        "hover:bg-gray-100/80 active:scale-[0.98]",
        active ? "bg-gray-100 text-gray-900 font-medium" : "text-gray-500 hover:text-gray-900",
        collapsed && "justify-center px-2"
      )}
    >
      <Icon className={cn("w-5 h-5 shrink-0", active ? "text-gray-900" : "text-gray-400 group-hover:text-gray-900")} />
      {!collapsed && <span className="text-sm truncate">{label}</span>}
    </Link>
  )
}

export const SidebarLayout = ({ children }: { children: React.ReactNode }) => {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  const menuItems = [
    { icon: RiDashboardLine, label: 'Panel Principal', href: '/library/dashboard' },
    { icon: RiBook3Line, label: 'Libros', href: '/library/books' },
    { icon: RiUserLine, label: 'Autores', href: '/library/authors' },
    { icon: RiPriceTag3Line, label: 'Categorías', href: '/library/categories' },
    { icon: RiExchangeLine, label: 'Préstamos', href: '/library/loans' },
  ]

  const handleLogout = async () => {
    try {
      const userService = new UsersService()
      await userService.logout()
    } catch (error) {
      console.error("Error logging out from server:", error)
    } finally {
      const { logout } = useAuthStore.getState()
      logout()
    }
  }

  return (
    <div className="flex h-screen bg-gray-50/50">
      {/* Sidebar */}
      <aside
        className={cn(
          "flex flex-col border-r border-gray-200 bg-white transition-all duration-300 ease-in-out",
          collapsed ? "w-16" : "w-64"
        )}
      >
        <div className={cn("flex items-center h-16 px-4 border-b border-gray-100", collapsed ? "justify-center" : "justify-between")}>
          {!collapsed && (
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center text-white shrink-0">
                <RiBook3Line className="w-5 h-5" />
              </div>
              <span className="font-semibold text-gray-900 truncate">USPG Library</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            className="text-gray-500 hover:text-gray-900"
          >
            {collapsed ? <RiMenuUnfoldLine className="w-5 h-5" /> : <RiMenuFoldLine className="w-5 h-5" />}
          </Button>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {menuItems.map((item) => (
            <SidebarItem
              key={item.href}
              {...item}
              active={location.pathname === item.href}
              collapsed={collapsed}
            />
          ))}
        </nav>

        <div className="p-3 border-t border-gray-100 space-y-1">
          <SidebarItem 
            icon={RiSettings4Line} 
            label="Ajustes" 
            href="/library/settings" 
            collapsed={collapsed} 
          />
          <SidebarItem 
            icon={RiLogoutBoxRLine} 
            label="Cerrar Sesión" 
            href="/" 
            collapsed={collapsed} 
            onClick={handleLogout}
          />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 border-b border-gray-200 bg-white/80 backdrop-blur-md sticky top-0 z-10 flex items-center px-8 justify-between">
            <h1 className="text-sm font-medium text-gray-500">
                {menuItems.find(i => i.href === location.pathname)?.label || 
                 (location.pathname === '/library/settings' ? 'Ajustes' : 'Biblioteca')}
            </h1>
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200" />
            </div>
        </header>
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
