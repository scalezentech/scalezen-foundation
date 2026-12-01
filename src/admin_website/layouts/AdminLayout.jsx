
import { useState } from "react"
import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { authApi } from "../../services/foundationApi"
import AdminSidebar from "./AdminSidebar"
import AdminNavbar from "./AdminNavbar"

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data: admin, isPending, isError } = useQuery({
    queryKey: ["admin", "me"],
    queryFn: authApi.getMe,
    retry: false,
  })

  const logoutMutation = useMutation({
    mutationFn: authApi.logout,
    onSettled: () => {
      queryClient.setQueryData(["admin", "me"], null)
      queryClient.removeQueries({ queryKey: ["admin"] })
      navigate("/admin/login", { replace: true })
    },
  })

  if (isPending) {
    return (
      <div className="flex h-dvh items-center justify-center bg-[#F7FAFA] text-sm font-medium text-navy">
        Checking session...
      </div>
    )
  }

  if (isError || !admin) {
    return <Navigate to="/admin/login" replace />
  }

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
        admin={admin}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        collapsed={collapsed}
        onLogout={() => logoutMutation.mutate()}
      />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <AdminNavbar
          admin={admin}
          currentPage={currentPage}
          onOpenSidebar={() => setSidebarOpen(true)}
          collapsed={collapsed}
          onToggleSidebar={() => setCollapsed(!collapsed)}
          onLogout={() => logoutMutation.mutate()}
        />

        <main className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
