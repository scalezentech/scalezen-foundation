
import { Navigate, Outlet, Link } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { ShieldCheck } from "lucide-react"
import { authApi } from "../../services/foundationApi"

const AuthLayout = () => {
  const { data: admin, isPending } = useQuery({
    queryKey: ["admin", "me"],
    queryFn: authApi.getMe,
    retry: false,
  })

  if (!isPending && admin) {
    return <Navigate to="/admin/dashboard" replace />
  }
  return (
    <div className="grid h-dvh w-full grid-cols-1 overflow-hidden bg-[#F7FAFA] lg:grid-cols-2">
      {/* Left Panel */}
      <section className="relative hidden h-full overflow-hidden bg-[#173052] px-10 py-8 text-white lg:flex lg:flex-col xl:px-16">
        <div className="absolute -right-40 -top-32 h-[500px] w-[500px] rounded-full border border-white/10" />

        <div className="absolute -bottom-48 -left-24 h-[550px] w-[550px] rounded-full bg-[#154E56]/70" />

        <Link to="/" className="relative z-10 w-fit">
          <img
            src="/logo-full.svg"
            alt="ScaleZen Foundation"
            className="h-15 rounded-xl"
          />
        </Link>

        <div className="relative z-10 my-auto max-w-xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#E8B44F]">
            <ShieldCheck size={15} />
            Administration Portal
          </div>

          <h1 className="text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
            Purposeful work deserves
            <span className="text-[#E8B44F]"> thoughtful </span>
            oversight.
          </h1>

          <p className="mt-7 max-w-md text-base leading-8 text-white/70">
            Manage programmes, applications, partnerships and the initiatives
            that support learners.
          </p>
        </div>

        <div className="relative z-10 flex justify-between text-xs text-white/50">
          <span>&copy; {new Date().getFullYear()} ScaleZen Foundation</span>
          <span>Internal access only</span>
        </div>
      </section>

      {/* Right Panel */}
      <section className="flex h-full min-h-0 flex-col overflow-y-auto px-6 py-5 sm:px-10 lg:px-12 xl:px-16">

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-6">
          <div className="mb-6 lg:hidden">
            <img
              src="/logo-full.svg"
              alt="ScaleZen Foundation"
              className="h-10 rounded-2xl"
            />
          </div>

          <Outlet />
        </div>

      </section>
    </div>
  )
}

export default AuthLayout
