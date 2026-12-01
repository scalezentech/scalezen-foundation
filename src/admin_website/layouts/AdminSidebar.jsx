
import { Link, NavLink, useNavigate } from "react-router-dom"
import {
    LayoutDashboard,
    FileText,
    GraduationCap,
    Handshake,
    Users,
    FolderOpen,
    Newspaper,
    Settings,
    ShieldCheck,
    X,
    ChevronRight,
    LogOut,
} from "lucide-react"

const navigationGroups = [
    {
        title: "Overview",
        items: [
            {
                label: "Dashboard",
                path: "/admin/dashboard",
                icon: LayoutDashboard,
            },
        ],
    },
    {
        title: "Management",
        items: [
            {
                label: "Applications",
                path: "/admin/applications",
                icon: FileText,
            },
            {
                label: "Programs",
                path: "/admin/programs",
                icon: GraduationCap,
            },
        ],
    },
    {
        title: "System",
        items: [
            {
                label: "Settings",
                path: "/admin/settings",
                icon: Settings,
            },
        ],
    },
]

const AdminSidebar = ({
    sidebarOpen,
    setSidebarOpen,
    collapsed,
}) => {
    const navigate = useNavigate()

    const closeSidebar = () => {
        setSidebarOpen(false)
    }

    const handleLogout = () => {
        closeSidebar()
        navigate("/admin/login", { replace: true })
    }

    return (
        <>
            {/* Mobile Overlay */}
            {sidebarOpen && (
                <button
                    type="button"
                    aria-label="Close sidebar"
                    onClick={closeSidebar}
                    className="fixed inset-0 z-40 bg-[#10243D]/50 backdrop-blur-sm lg:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#E4ECEB] bg-white transition-all duration-300 lg:static lg:z-auto lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
                    } ${collapsed ? "lg:w-20" : "lg:w-72"}`}
            >

                {/* Logo */}
                <div
                    className={`flex h-20 shrink-0 items-center border-b border-[#E4ECEB] px-5 ${collapsed ? "lg:justify-center lg:px-3" : "justify-between"
                        }`}
                >
                    <Link
                        to="/admin/dashboard"
                        onClick={closeSidebar}
                        className="flex min-w-0 items-center gap-3"
                    >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173052] text-white">
                            <ShieldCheck size={22} />
                        </div>

                        <div className={`${collapsed ? "lg:hidden" : ""}`}>
                            <p className="whitespace-nowrap text-base font-bold tracking-tight text-[#173052]">
                                ScaleZen
                            </p>

                            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#154E56]">
                                Foundation Admin
                            </p>
                        </div>
                    </Link>

                    <button
                        type="button"
                        onClick={closeSidebar}
                        aria-label="Close sidebar"
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-[#F3F8F7] hover:text-[#173052] lg:hidden"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="admin-sidebar-scroll flex-1 space-y-7 overflow-y-auto overflow-x-hidden px-3 py-6">          {navigationGroups.map((group) => (
                    <div key={group.title}>
                        <p
                            className={`mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 ${collapsed ? "lg:hidden" : ""
                                }`}
                        >
                            {group.title}
                        </p>

                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const Icon = item.icon

                                return (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        end
                                        onClick={closeSidebar}
                                        title={collapsed ? item.label : undefined}
                                        className={({ isActive }) =>
                                            `group flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition ${isActive
                                                ? "bg-[#E4F0EF] text-[#154E56]"
                                                : "text-slate-600 hover:bg-[#F3F8F7] hover:text-[#173052]"
                                            } ${collapsed ? "lg:justify-center lg:px-0" : ""}`
                                        }
                                    >
                                        <Icon
                                            size={19}
                                            strokeWidth={2}
                                            className="shrink-0"
                                        />

                                        <span
                                            className={`flex-1 whitespace-nowrap ${collapsed ? "lg:hidden" : ""
                                                }`}
                                        >
                                            {item.label}
                                        </span>

                                        <ChevronRight
                                            size={15}
                                            className={`shrink-0 text-[#154E56] opacity-0 transition group-[.active]:opacity-100 ${collapsed ? "lg:hidden" : ""
                                                }`}
                                        />
                                    </NavLink>
                                )
                            })}
                        </div>
                    </div>
                ))}
                </nav>

                {/* Sidebar Footer */}
                <div className="shrink-0 border-t border-[#E4ECEB] p-3">

                    {/* Administrator Profile */}
                    <div
                        className={`flex items-center gap-3 rounded-xl p-2 ${collapsed ? "lg:justify-center" : ""
                            }`}
                    >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E4F0EF] text-sm font-bold text-[#154E56]">
                            AD
                        </div>

                        <div className={`${collapsed ? "lg:hidden" : ""}`}>
                            <p className="text-sm font-semibold text-[#173052]">
                                Administrator
                            </p>

                            <p className="text-xs text-slate-500">
                                Admin account
                            </p>
                        </div>
                    </div>

                    {/* Sign Out */}
                    <button
                        type="button"
                        onClick={handleLogout}
                        title={collapsed ? "Sign Out" : undefined}
                        className={`mt-2 flex h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-red-600 transition hover:bg-red-50 ${collapsed ? "lg:justify-center lg:px-0" : ""
                            }`}
                    >
                        <LogOut size={19} className="shrink-0" />

                        <span className={`${collapsed ? "lg:hidden" : ""}`}>
                            Sign Out
                        </span>
                    </button>
                </div>
            </aside>
        </>
    )
}

export default AdminSidebar
