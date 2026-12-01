
import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"

const AuthField = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete
}) => {

  const [showPassword, setShowPassword] = useState(false)

  const isPassword = type === "password"

  return (
    <label className="block">

      <span className="mb-2 block text-sm font-semibold text-[#173052]">
        {label}
      </span>

      <div className="relative">

        <input
          type={isPassword && showPassword ? "text" : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
          className="h-12 w-full rounded-xl border border-[#DCE6E5] bg-white px-4 pr-12 text-sm text-[#173052] outline-none transition placeholder:text-slate-400 hover:border-[#B7CDCA] focus:border-[#154E56] focus:ring-4 focus:ring-[#154E56]/10"
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#154E56]"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        )}

      </div>

    </label>
  )
}

export default AuthField
