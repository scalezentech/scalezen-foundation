
import { useState } from "react"
import { Link } from "react-router-dom"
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

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("")
  const [errorMsg, setErrorMsg] = useState("")
  const [result, setResult] = useState(null)

  const forgotMutation = useMutation({
    mutationFn: authApi.forgotPassword,
    onSuccess: (data) => {
      setErrorMsg("")
      setResult(data)
    },
    onError: (err) => {
      setErrorMsg(getApiError(err, "Unable to process password reset request."))
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) {
      setErrorMsg("Please enter your administrator email.")
      return
    }
    forgotMutation.mutate({ email: email.trim() })
  }

  return (
    <div>
      <AuthErrorPopup
        title="Request failed"
        message={errorMsg}
        onClose={() => setErrorMsg("")}
      />
      <div className="mb-8">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E4F0EF] text-[#154E56]">
          <KeyRound size={22} />
        </div>

        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#B18432]">
          Account Recovery
        </p>

        <h2 className="text-3xl font-semibold tracking-tight text-[#173052] sm:text-4xl">
          Forgot Password?
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          Enter your administrator email to request a password reset.
        </p>
      </div>

      {result ? (
        <div className="rounded-2xl border border-[#CFE4DC] bg-[#F0F8F5] p-6">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#DCEFE6] text-[#18704D]">
            <CheckCircle2 size={23} />
          </div>

          <h3 className="text-lg font-semibold text-[#173052]">
            Request received
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            {result.message}
          </p>

          {result.devResetToken && (
            <div className="mt-4 rounded-xl bg-white p-3 text-xs text-slate-600">
              <p className="font-semibold text-navy">Dev Reset Link:</p>
              <Link
                to={`/admin/reset-password?token=${encodeURIComponent(result.devResetToken)}`}
                className="mt-1 inline-block font-semibold text-[#154E56] underline"
              >
                Continue to Reset Password
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              setResult(null)
              setEmail("")
            }}
            className="mt-5 text-sm font-semibold text-[#154E56] hover:underline"
          >
            Submit another request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <AuthField
            label="Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setErrorMsg("")
            }}
            placeholder="Enter your administrator email"
            autoComplete="email"
          />

          <button
            type="submit"
            disabled={forgotMutation.isPending}
            className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#154E56] px-5 text-sm font-semibold text-white shadow-lg shadow-[#154E56]/15 transition hover:-translate-y-0.5 hover:bg-[#0E3B42] disabled:opacity-60"
          >
            {forgotMutation.isPending ? "Sending Request..." : "Request Password Reset"}
            <ArrowRight
              size={17}
              className="transition group-hover:translate-x-1"
            />
          </button>
        </form>
      )}

      <div className="mt-8 flex items-start gap-3 border-t border-[#E5ECEB] pt-6">
        <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#154E56]" />

        <p className="text-xs leading-5 text-slate-500">
          For account security, password recovery is handled by an
          authorised administrator.
        </p>
      </div>

      <Link
        to="/admin/login"
        className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#154E56] transition hover:text-[#0E3B42]"
      >
        <ArrowLeft size={17} />
        Back to Sign In
      </Link>
    </div>
  )
}

export default ForgotPasswordPage
