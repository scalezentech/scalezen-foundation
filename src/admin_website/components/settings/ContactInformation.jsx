
import { Mail, Phone, MapPin, Globe } from "lucide-react"

const ContactInformation = ({ formData, onChange }) => {
  const handleChange = (e) => {
    const { name, value } = e.target
    onChange(name, value)
  }

  const inputClass =
    "w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-teal focus:ring-2 focus:ring-teal/10"

  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="border-b border-gray-100 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-light-teal text-teal">
            <Globe size={20} />
          </div>

          <div>
            <h2 className="font-semibold text-navy">
              Contact Information
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Official communication details of the foundation.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-navy">
            <Mail size={15} className="text-gray-400" />
            Official Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter official email"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-navy">
            <Phone size={15} className="text-gray-400" />
            Contact / WhatsApp Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="e.g. +91 9876543210"
            className={inputClass}
          />
          <p className="mt-1.5 text-xs text-gray-400">
            Used for official contact info and WhatsApp partnership redirects.
          </p>
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-navy">
            <MapPin size={15} className="text-gray-400" />
            Registered Address
          </label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows={3}
            placeholder="Enter registered address"
            className={`${inputClass} resize-none`}
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-navy">
            <Globe size={15} className="text-gray-400" />
            Website URL
          </label>
          <input
            type="url"
            name="website"
            value={formData.website}
            onChange={handleChange}
            placeholder="https://example.org"
            className={inputClass}
          />
        </div>
      </div>
    </section>
  )
}

export default ContactInformation
