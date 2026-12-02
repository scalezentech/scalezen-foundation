import { useEffect } from "react"
import { AlertCircle, X } from "lucide-react"

const AuthErrorPopup = ({ message, title = "Action failed", onClose, duration = 5000 }) => {
  useEffect(() => {
    if (!message || !duration) return undefined
    const timer = setTimeout(() => {
      onClose?.()
    }, duration)
    return () => clearTimeout(timer)
  }, [message, duration, onClose])

  if (!message) return null

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="fixed right-4 top-4 z-50 w-[calc(100%-2rem)] max-w-sm overflow-hidden rounded-2xl border border-rose-200 bg-white shadow-xl shadow-rose-950/10 ring-1 ring-black/5 sm:right-6 sm:top-6"
    >
      <div className="flex items-start gap-3 p-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
          <AlertCircle size={19} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-[#173052]">{title}</p>
          <p className="mt-0.5 text-sm leading-5 text-slate-600">{message}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close error message"
          className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
        >
          <X size={16} />
        </button>
      </div>
      <div className="h-1 w-full bg-rose-100">
        <div
          key={message}
          style={{ animation: `popup-progress ${duration}ms linear forwards` }}
          className="h-full bg-rose-500"
        />
      </div>
    </div>
  )
}

export default AuthErrorPopup
