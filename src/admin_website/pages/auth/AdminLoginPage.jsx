
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { ArrowRight, LockKeyhole, ShieldCheck } from "lucide-react"
import AuthField from "../../components/auth/AuthField"
import AuthErrorPopup from "../../components/auth/AuthErrorPopup"
import { authApi } from "../../../services/foundationApi"
import { getApiError } from "../../../lib/api"

const AdminLoginPage = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")

  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      queryClient.setQueryData(["admin", "me"], data.admin)
      navigate("/admin/dashboard", { replace: true })
    },
    onError: (error) => {
      setMessage(getApiError(error, "Invalid email or password."))
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setMessage("")

    if (!email.trim() || !password) {
      setMessage("Please enter both your email and password.")
      return
    }

    loginMutation.mutate({ email: email.trim(), password })
  }

  return (
    <div className="flex h-full min-h-0 w-full flex-col justify-center">
      <AuthErrorPopup
        title="Sign in failed"
        message={message}
        onClose={() => setMessage("")}
      />
      <div className="">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-light-teal text-teal">
          <LockKeyhole size={22} />
        </div>

        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#B18432]">
          Welcome Back
        </p>

        <h2 className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
          Admin Sign In
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          Sign in to access the ScaleZen Foundation administration portal.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <AuthField
          label="Email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setMessage("")
          }}
          placeholder="Enter your email"
          autoComplete="email"
        />

        <div>
          <AuthField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setMessage("")
            }}
            placeholder="Enter your password"
            autoComplete="current-password"
          />

          <div className="mt-3 flex justify-end">
            <Link
              to="/admin/forgot-password"
              className="text-sm font-semibold text-teal transition hover:text-dark-teal"
            >
              Forgot password?
            </Link>
          </div>
        </div>

        <button
          type="submit"
          disabled={loginMutation.isPending}
          className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white shadow-lg shadow-[#154E56]/15 transition hover:-translate-y-0.5 hover:bg-dark-teal disabled:opacity-60"
        >
          {loginMutation.isPending ? "Signing In..." : "Sign In"}
          <ArrowRight
            size={17}
            className="transition group-hover:translate-x-1"
          />
        </button>
      </form>

      <div className="mt-8 flex items-start gap-3 border-t border-teal/30 pt-6">
        <ShieldCheck
          size={18}
          className="mt-0.5 shrink-0 text-teal"
        />

        <p className="text-xs leading-5 text-slate-500">
          This portal is restricted to authorised administrators.
          Keep your login credentials confidential.
        </p>
      </div>
    </div>
  )
}

export default AdminLoginPage
