
import { useState } from "react";
import {
    Building2,
    User,
    Mail,
    Phone,
    MapPin,
    MessageSquare,
    ArrowRight,
    ShieldCheck,
    Handshake,
} from "lucide-react";

const initialFormData = {
    organisation: "",
    contactPerson: "",
    designation: "",
    email: "",
    phone: "",
    location: "",
    supportArea: "",
    message: "",
    consent: false,
};

const supportOptions = [
    "Educational Programme Support",
    "Learning Resource Sponsorship",
    "Digital Learning Initiatives",
    "Student Guidance & Mentorship",
    "School & Community Outreach",
    "Strategic Institutional Collaboration",
    "Other",
];

const CSRContactSection = () => {
    const [formData, setFormData] = useState(initialFormData);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        // Temporary frontend behaviour only.
        // Connect this form to a secure backend before production.
        console.log("CSR Partnership Enquiry:", formData);

        setSubmitted(true);
        setFormData(initialFormData);
    };

    return (
        <section
            id="csr-enquiry"
            className="bg-off-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
            <div className="mx-auto max-w-[1320px]">

                {/* Section Heading */}
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <Handshake size={16} />
                        Corporate Partnership Enquiry
                    </div>

                    <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                        Let's Explore
                        <span className="text-teal">
                            {" "}a Meaningful Collaboration.
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                        Tell us about your organisation and its educational
                        priorities. We welcome conversations about potential
                        areas of collaboration with ScaleZen Foundation.
                    </p>
                </div>

                {/* Form Layout */}
                <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">

                    {/* Information Panel */}
                    <div className="rounded-2xl bg-navy p-7 text-white sm:p-9">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-gold">
                            <Building2 size={25} />
                        </div>

                        <h3 className="mt-6 text-2xl font-bold">
                            Start a Conversation With Us
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-white/75">
                            Whether your organisation is interested in
                            educational programme support, student development
                            or community outreach, we would like to understand
                            your priorities.
                        </p>

                        <div className="mt-8 space-y-5 border-t border-white/15 pt-7">
                            <div className="flex items-start gap-3">
                                <ShieldCheck
                                    size={20}
                                    className="mt-0.5 shrink-0 text-gold"
                                />
                                <div>
                                    <h4 className="text-sm font-semibold">
                                        Expression of Interest
                                    </h4>
                                    <p className="mt-1 text-xs leading-6 text-white/65">
                                        This form is for an initial discussion,
                                        not a funding or donation commitment.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Handshake
                                    size={20}
                                    className="mt-0.5 shrink-0 text-gold"
                                />
                                <div>
                                    <h4 className="text-sm font-semibold">
                                        Mutual Understanding
                                    </h4>
                                    <p className="mt-1 text-xs leading-6 text-white/65">
                                        Any future collaboration will require
                                        appropriate review and mutually agreed
                                        terms.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <MessageSquare
                                    size={20}
                                    className="mt-0.5 shrink-0 text-gold"
                                />
                                <div>
                                    <h4 className="text-sm font-semibold">
                                        Clear Communication
                                    </h4>
                                    <p className="mt-1 text-xs leading-6 text-white/65">
                                        Share your interests so that a suitable
                                        discussion can be explored.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enquiry Form */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
                        {submitted ? (
                            <div
                                role="status"
                                className="flex min-h-[420px] flex-col items-center justify-center text-center"
                            >
                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-light-teal text-teal">
                                    <ShieldCheck size={32} />
                                </div>

                                <h3 className="mt-6 text-2xl font-bold text-navy">
                                    Enquiry Recorded in This Demo
                                </h3>

                                <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">
                                    The form currently demonstrates the
                                    frontend interaction only. Your enquiry
                                    has not been sent to the Foundation.
                                    A secure backend must be connected before
                                    this form can accept real submissions.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => setSubmitted(false)}
                                    className="mt-7 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-dark-teal"
                                >
                                    Submit Another Enquiry
                                </button>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                className="space-y-6"
                            >
                                <div>
                                    <h3 className="text-xl font-bold text-navy">
                                        Organisation Details
                                    </h3>
                                    <p className="mt-2 text-sm text-slate-500">
                                        Fields marked with * are required.
                                    </p>
                                </div>

                                {/* Organisation */}
                                <div>
                                    <label
                                        htmlFor="organisation"
                                        className="mb-2 block text-sm font-semibold text-navy"
                                    >
                                        Organisation Name *
                                    </label>

                                    <div className="relative">
                                        <Building2
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                        <input
                                            id="organisation"
                                            name="organisation"
                                            type="text"
                                            required
                                            maxLength={150}
                                            value={formData.organisation}
                                            onChange={handleChange}
                                            placeholder="Enter organisation name"
                                            className="w-full rounded-xl border border-slate-200 bg-off-white py-3.5 pl-11 pr-4 text-sm text-navy outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/10"
                                        />
                                    </div>
                                </div>

                                {/* Contact Person & Designation */}
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="contactPerson"
                                            className="mb-2 block text-sm font-semibold text-navy"
                                        >
                                            Contact Person *
                                        </label>

                                        <div className="relative">
                                            <User
                                                size={18}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                            />
                                            <input
                                                id="contactPerson"
                                                name="contactPerson"
                                                type="text"
                                                required
                                                maxLength={100}
                                                value={formData.contactPerson}
                                                onChange={handleChange}
                                                placeholder="Full name"
                                                className="w-full rounded-xl border border-slate-200 bg-off-white py-3.5 pl-11 pr-4 text-sm text-navy outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/10"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="designation"
                                            className="mb-2 block text-sm font-semibold text-navy"
                                        >
                                            Designation
                                        </label>

                                        <input
                                            id="designation"
                                            name="designation"
                                            type="text"
                                            maxLength={100}
                                            value={formData.designation}
                                            onChange={handleChange}
                                            placeholder="e.g. CSR Manager"
                                            className="w-full rounded-xl border border-slate-200 bg-off-white px-4 py-3.5 text-sm text-navy outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/10"
                                        />
                                    </div>
                                </div>

                                {/* Email & Phone */}
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="mb-2 block text-sm font-semibold text-navy"
                                        >
                                            Official Email *
                                        </label>

                                        <div className="relative">
                                            <Mail
                                                size={18}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                            />
                                            <input
                                                id="email"
                                                name="email"
                                                type="email"
                                                required
                                                maxLength={254}
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="name@organisation.com"
                                                className="w-full rounded-xl border border-slate-200 bg-off-white py-3.5 pl-11 pr-4 text-sm text-navy outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/10"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="phone"
                                            className="mb-2 block text-sm font-semibold text-navy"
                                        >
                                            Contact Number
                                        </label>

                                        <div className="relative">
                                            <Phone
                                                size={18}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                            />
                                            <input
                                                id="phone"
                                                name="phone"
                                                type="tel"
                                                maxLength={20}
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="Enter phone number"
                                                className="w-full rounded-xl border border-slate-200 bg-off-white py-3.5 pl-11 pr-4 text-sm text-navy outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/10"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Location */}
                                <div>
                                    <label
                                        htmlFor="location"
                                        className="mb-2 block text-sm font-semibold text-navy"
                                    >
                                        Organisation Location
                                    </label>

                                    <div className="relative">
                                        <MapPin
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                        <input
                                            id="location"
                                            name="location"
                                            type="text"
                                            maxLength={150}
                                            value={formData.location}
                                            onChange={handleChange}
                                            placeholder="City, State"
                                            className="w-full rounded-xl border border-slate-200 bg-off-white py-3.5 pl-11 pr-4 text-sm text-navy outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/10"
                                        />
                                    </div>
                                </div>

                                {/* Support Area */}
                                <div>
                                    <label
                                        htmlFor="supportArea"
                                        className="mb-2 block text-sm font-semibold text-navy"
                                    >
                                        Preferred Area of Collaboration *
                                    </label>

                                    <select
                                        id="supportArea"
                                        name="supportArea"
                                        required
                                        value={formData.supportArea}
                                        onChange={handleChange}
                                        className="w-full rounded-xl border border-slate-200 bg-off-white px-4 py-3.5 text-sm text-navy outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/10"
                                    >
                                        <option value="" disabled>
                                            Select an area
                                        </option>

                                        {supportOptions.map((option) => (
                                            <option key={option} value={option}>
                                                {option}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Message */}
                                <div>
                                    <label
                                        htmlFor="message"
                                        className="mb-2 block text-sm font-semibold text-navy"
                                    >
                                        Tell Us About Your Interest
                                    </label>

                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        maxLength={2000}
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Share your organisation's interests or potential collaboration ideas..."
                                        className="w-full resize-y rounded-xl border border-slate-200 bg-off-white px-4 py-3.5 text-sm leading-7 text-navy outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/10"
                                    />
                                </div>

                                {/* Consent */}
                                <div className="rounded-xl bg-off-white p-4">
                                    <label className="flex cursor-pointer items-start gap-3">
                                        <input
                                            type="checkbox"
                                            name="consent"
                                            checked={formData.consent}
                                            onChange={handleChange}
                                            required
                                            className="mt-1 h-4 w-4 shrink-0 accent-teal"
                                        />

                                        <span className="text-xs leading-6 text-slate-600">
                                            I agree to be contacted by
                                            ScaleZen Foundation regarding
                                            this enquiry and understand that
                                            submitting this form does not
                                            constitute a donation, financial
                                            commitment or confirmed partnership.
                                        </span>
                                    </label>
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-teal px-7 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-dark-teal"
                                >
                                    Submit Partnership Enquiry
                                    <ArrowRight
                                        size={18}
                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </button>

                                <p className="text-center text-xs leading-6 text-slate-500">
                                    This is an expression-of-interest form.
                                    No payment or funding commitment is
                                    requested or accepted through it.
                                </p>
                            </form>
                        )}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default CSRContactSection;
