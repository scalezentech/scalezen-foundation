
import { useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { useMutation } from "@tanstack/react-query"
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  KeyRound,
  ShieldCheck,
} from "lucide-react"
import AuthField from "../../components/auth/AuthField"
import AuthErrorPopup from "../../components/auth/AuthErrorPopup"
import { authApi } from "../../../services/foundationApi"
import { getApiError } from "../../../lib/api"

const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams()
  const token = (searchParams.get("token") || "").trim()
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [message, setMessage] = useState("")
  const [success, setSuccess] = useState(false)

  const resetMutation = useMutation({
    mutationFn: authApi.resetPassword,
    onSuccess: () => {
      setSuccess(true)
    },
    onError: (err) => {
      setMessage(getApiError(err, "Invalid or expired reset token."))
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setMessage("")

    if (!token) {
      setMessage("Invalid or missing reset link. Please request a new password reset.")
      return
    }

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.")
      return
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match. Please try again.")
      return
    }

    resetMutation.mutate({ token, password })
  }

  return (
    <div className="w-full">
      <AuthErrorPopup
        title="Reset failed"
        message={message}
        onClose={() => setMessage("")}
      />
      <div className="">
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-light-teal text-teal">
          <KeyRound size={21} />
        </div>

        <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#B18432]">
          Account Security
        </p>

        <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
          Reset Password
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Create a new password for your administrator account.
        </p>
      </div>

      {success ? (
        <div className="rounded-2xl border border-[#CFE4DC] bg-[#F0F8F5] p-5">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#DCEFE6] text-[#18704D]">
            <CheckCircle2 size={22} />
          </div>

          <h3 className="text-lg font-semibold text-navy">
            Password updated
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Your administrator password has been reset. You can now sign in with your new password.
          </p>

          <Link
            to="/admin/login"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-dark-teal"
          >
            Go to Sign In
            <ArrowRight size={16} />
          </Link>
        </div>
      ) : !token ? (
        <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50/70 p-5">
          <h3 className="text-base font-semibold text-navy">
            Reset link is missing or invalid
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Please open the password reset link sent to your email, or request a new reset link.
          </p>
          <Link
            to="/admin/forgot-password"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-dark-teal"
          >
            Request new reset link
            <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <AuthField
              label="New Password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setMessage("")
              }}
              placeholder="Enter your new password"
              autoComplete="new-password"
            />

            <AuthField
              label="Confirm New Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value)
                setMessage("")
              }}
              placeholder="Confirm your new password"
              autoComplete="new-password"
            />

            <p className="text-xs leading-5 text-slate-500">
              Use at least 8 characters for your password.
            </p>

            <button
              type="submit"
              disabled={resetMutation.isPending}
              className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 text-sm font-semibold text-white shadow-lg shadow-[#154E56]/15 transition hover:-translate-y-0.5 hover:bg-dark-teal disabled:opacity-60"
            >
              {resetMutation.isPending ? "Resetting..." : "Reset Password"}
              <ArrowRight
                size={17}
                className="transition group-hover:translate-x-1"
              />
            </button>
          </form>
      )}

      <div className="mt-5 flex items-start gap-3 border-t border-teal/30 pt-4">
        <ShieldCheck size={18} className="mt-0.5 shrink-0 text-teal" />

        <p className="text-xs leading-5 text-slate-500">
          Choose a strong password and do not share your administrator
          credentials with anyone.
        </p>
      </div>

      {!success && (
        <Link
          to="/admin/login"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal transition hover:text-dark-teal"
        >
          <ArrowLeft size={17} />
          Back to Sign In
        </Link>
      )}
    </div>
  )
}

export default ResetPasswordPage
