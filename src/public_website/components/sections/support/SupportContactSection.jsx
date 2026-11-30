
import { useState } from "react";
import {
    HeartHandshake,
    User,
    Mail,
    Phone,
    MapPin,
    MessageSquare,
    ArrowRight,
    ShieldCheck,
} from "lucide-react";

const initialFormData = {
    name: "",
    email: "",
    phone: "",
    location: "",
    supportType: "",
    message: "",
    consent: false,
};

const supportOptions = [
    "Volunteering",
    "Academic Mentorship",
    "Career Guidance",
    "Educational Content & Resources",
    "School & Community Outreach",
    "Professional Expertise",
    "Future Financial Support Enquiry",
    "Other",
];

const SupportContactSection = () => {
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

        // Frontend demonstration only.
        // Connect a secure backend before accepting real enquiries.
        console.log("Support Enquiry:", formData);

        setSubmitted(true);
        setFormData(initialFormData);
    };

    return (
        <section
            id="support-enquiry"
            className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
            <div className="mx-auto max-w-[1320px]">

                {/* Heading */}
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <HeartHandshake size={16} />
                        Express Your Interest
                    </div>

                    <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                        Be Part of
                        <span className="text-teal"> Something Meaningful.</span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                        Tell us how you would like to support our mission.
                        Whether through your time, knowledge, skills or
                        future collaboration, we welcome your interest.
                    </p>
                </div>

                {/* Form Layout */}
                <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">

                    {/* Information Panel */}
                    <div className="rounded-2xl bg-navy p-7 text-white sm:p-9">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-gold">
                            <HeartHandshake size={25} />
                        </div>

                        <h3 className="mt-6 text-2xl font-bold">
                            Every Contribution Begins With an Idea.
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-white/75">
                            Tell us about your interests and the ways you
                            would like to participate. We can explore
                            suitable opportunities as the Foundation
                            develops its programmes.
                        </p>

                        <div className="mt-8 space-y-5 border-t border-white/15 pt-7">
                            <div className="flex items-start gap-3">
                                <User
                                    size={20}
                                    className="mt-0.5 shrink-0 text-gold"
                                />
                                <div>
                                    <h4 className="text-sm font-semibold">
                                        Individual Participation
                                    </h4>
                                    <p className="mt-1 text-xs leading-6 text-white/65">
                                        Express interest in volunteering,
                                        mentoring and community engagement.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <ShieldCheck
                                    size={20}
                                    className="mt-0.5 shrink-0 text-gold"
                                />
                                <div>
                                    <h4 className="text-sm font-semibold">
                                        Responsible Engagement
                                    </h4>
                                    <p className="mt-1 text-xs leading-6 text-white/65">
                                        Participation will depend on
                                        suitability, programme needs
                                        and appropriate safeguards.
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
                                        No Financial Commitment
                                    </h4>
                                    <p className="mt-1 text-xs leading-6 text-white/65">
                                        This form does not request or
                                        accept donations or payments.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enquiry Form */}
                    <div className="rounded-2xl border border-slate-200 bg-off-white p-6 sm:p-9">
                        {submitted ? (
                            <div
                                role="status"
                                className="flex min-h-[400px] flex-col items-center justify-center text-center"
                            >
                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-light-teal text-teal">
                                    <ShieldCheck size={32} />
                                </div>

                                <h3 className="mt-6 text-2xl font-bold text-navy">
                                    Demo Interaction Complete
                                </h3>

                                <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">
                                    This form is currently a frontend
                                    demonstration. Your enquiry has not
                                    been sent or stored by the Foundation.
                                    A secure backend must be connected
                                    before real submissions can be accepted.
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
                                        Your Details
                                    </h3>

                                    <p className="mt-2 text-sm text-slate-500">
                                        Fields marked with * are required.
                                    </p>
                                </div>

                                {/* Name */}
                                <div>
                                    <label
                                        htmlFor="support-name"
                                        className="mb-2 block text-sm font-semibold text-navy"
                                    >
                                        Full Name *
                                    </label>

                                    <div className="relative">
                                        <User
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />

                                        <input
                                            id="support-name"
                                            name="name"
                                            type="text"
                                            required
                                            maxLength={100}
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Enter your full name"
                                            className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-navy outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/10"
                                        />
                                    </div>
                                </div>

                                {/* Email and Phone */}
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="support-email"
                                            className="mb-2 block text-sm font-semibold text-navy"
                                        >
                                            Email Address *
                                        </label>

                                        <div className="relative">
                                            <Mail
                                                size={18}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                            />

                                            <input
                                                id="support-email"
                                                name="email"
                                                type="email"
                                                required
                                                maxLength={254}
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="you@example.com"
                                                className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-navy outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/10"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="support-phone"
                                            className="mb-2 block text-sm font-semibold text-navy"
                                        >
                                            Phone Number
                                        </label>

                                        <div className="relative">
                                            <Phone
                                                size={18}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                            />

                                            <input
                                                id="support-phone"
                                                name="phone"
                                                type="tel"
                                                maxLength={20}
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="Enter phone number"
                                                className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-navy outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/10"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Location */}
                                <div>
                                    <label
                                        htmlFor="support-location"
                                        className="mb-2 block text-sm font-semibold text-navy"
                                    >
                                        Your Location
                                    </label>

                                    <div className="relative">
                                        <MapPin
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />

                                        <input
                                            id="support-location"
                                            name="location"
                                            type="text"
                                            maxLength={150}
                                            value={formData.location}
                                            onChange={handleChange}
                                            placeholder="City, State"
                                            className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-navy outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/10"
                                        />
                                    </div>
                                </div>

                                {/* Support Type */}
                                <div>
                                    <label
                                        htmlFor="support-type"
                                        className="mb-2 block text-sm font-semibold text-navy"
                                    >
                                        How Would You Like to Support Us? *
                                    </label>

                                    <select
                                        id="support-type"
                                        name="supportType"
                                        required
                                        value={formData.supportType}
                                        onChange={handleChange}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-navy outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/10"
                                    >
                                        <option value="" disabled>
                                            Select your preferred area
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
                                        htmlFor="support-message"
                                        className="mb-2 block text-sm font-semibold text-navy"
                                    >
                                        Tell Us More
                                    </label>

                                    <div className="relative">
                                        <MessageSquare
                                            size={18}
                                            className="absolute left-4 top-4 text-slate-400"
                                        />

                                        <textarea
                                            id="support-message"
                                            name="message"
                                            rows={5}
                                            maxLength={2000}
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Share your interests, experience or ideas..."
                                            className="w-full resize-y rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm leading-7 text-navy outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/10"
                                        />
                                    </div>
                                </div>

                                {/* Consent */}
                                <div className="rounded-xl border border-slate-200 bg-white p-4">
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
                                            I agree to be contacted regarding
                                            my enquiry and understand that
                                            submitting this form does not
                                            constitute a donation, financial
                                            commitment or confirmed
                                            volunteering opportunity.
                                        </span>
                                    </label>
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-teal px-7 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-dark-teal"
                                >
                                    Submit Expression of Interest
                                    <ArrowRight
                                        size={18}
                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </button>

                                <p className="text-center text-xs leading-6 text-slate-500">
                                    This form is for expressions of interest
                                    only. No payment details or financial
                                    contributions are collected.
                                </p>
                            </form>
                        )}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default SupportContactSection;
