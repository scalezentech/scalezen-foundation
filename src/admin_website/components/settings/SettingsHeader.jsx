
import { Settings } from "lucide-react"

const SettingsHeader = () => {
  return (
    <div>
      <div className="flex items-center gap-2 text-sm font-medium text-teal">
        <Settings size={17} />
        <span>System Configuration</span>
      </div>

      <h1 className="mt-2 text-2xl font-bold tracking-tight text-navy">
        Settings
      </h1>

      <p className="mt-1 text-sm text-gray-500">
        Manage foundation information, contact details, and account security.
      </p>
    </div>
  )
}

export default SettingsHeader
