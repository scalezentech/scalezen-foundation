
import { useState } from "react"
import { Outlet, useLocation } from "react-router-dom"


import AdminSidebar from "./AdminSidebar"
import AdminNavbar from "./AdminNavbar"

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  const location = useLocation()

  const currentPage =
    {
      "/admin/dashboard": "Dashboard",
      "/admin/applications": "Applications",
      "/admin/programs": "Programs",
      "/admin/partnerships": "Partnerships",
      "/admin/users": "Users",
      "/admin/resources": "Resources",
      "/admin/updates": "Updates",
      "/admin/settings": "Settings",
    }[location.pathname] || "Dashboard"

  return (
    <div className="flex h-dvh overflow-hidden bg-[#F7FAFA] text-navy">

      <AdminSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        collapsed={collapsed}
      />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <AdminNavbar
          currentPage={currentPage}
          onOpenSidebar={() => setSidebarOpen(true)}
          collapsed={collapsed}
          onToggleSidebar={() => setCollapsed(!collapsed)}
        />

        <main className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
