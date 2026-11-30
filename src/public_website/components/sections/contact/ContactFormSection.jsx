
import { useState } from "react";
import {
    Send,
    User,
    Mail,
    Phone,
    MessageSquare,
    ClipboardList,
    ShieldCheck,
} from "lucide-react";

const initialForm = {
    name: "",
    email: "",
    phone: "",
    category: "",
    subject: "",
    message: "",
};

const ContactFormSection = () => {
    const [formData, setFormData] = useState(initialForm);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        // Connect this handler to your backend/API when it is ready.
        console.log("Contact enquiry:", formData);
    };

    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-off-white px-4 py-3 text-sm text-navy outline-none transition-all placeholder:text-slate-400 focus:border-teal focus:ring-2 focus:ring-teal/10";

    return (
        <section
            id="contact-form"
            className="bg-off-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
            <div className="mx-auto max-w-[1320px]">
                <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">

                    {/* Left Content */}
                    <div>
                        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-light-teal px-4 py-2 text-xs font-semibold tracking-wide text-teal">
                            <MessageSquare size={15} />
                            Send Us a Message
                        </span>

                        <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                            We'd Like to
                            <span className="block text-teal">Hear From You.</span>
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
                            Share your question, idea, or proposal with us.
                            Provide a few details so our team can understand
                            your enquiry and respond appropriately.
                        </p>

                        <div className="mt-8 space-y-5">
                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-light-teal text-teal">
                                    <User size={20} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-navy">
                                        Tell Us About Yourself
                                    </h3>
                                    <p className="mt-1 text-sm leading-6 text-slate-600">
                                        Let us know whether you are a student,
                                        parent, educator, or potential partner.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-light-teal text-teal">
                                    <MessageSquare size={20} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-navy">
                                        Explain Your Enquiry
                                    </h3>
                                    <p className="mt-1 text-sm leading-6 text-slate-600">
                                        Include the relevant details so we can
                                        understand how to direct your message.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-light-teal text-teal">
                                    <ShieldCheck size={20} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-navy">
                                        Share Only Necessary Information
                                    </h3>
                                    <p className="mt-1 text-sm leading-6 text-slate-600">
                                        Do not include passwords, financial details,
                                        or sensitive identity documents in this form.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
                        <div className="mb-8">
                            <h3 className="text-2xl font-bold text-navy">
                                Send an Enquiry
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-slate-500">
                                Fields marked with * are required.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="contact-name"
                                        className="mb-2 block text-sm font-semibold text-navy"
                                    >
                                        Full Name *
                                    </label>
                                    <div className="relative">
                                        <User
                                            size={17}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                        <input
                                            id="contact-name"
                                            name="name"
                                            type="text"
                                            autoComplete="name"
                                            required
                                            maxLength={100}
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Enter your name"
                                            className={`${inputClass} pl-11`}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact-email"
                                        className="mb-2 block text-sm font-semibold text-navy"
                                    >
                                        Email Address *
                                    </label>
                                    <div className="relative">
                                        <Mail
                                            size={17}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                        <input
                                            id="contact-email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            required
                                            maxLength={254}
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="you@example.com"
                                            className={`${inputClass} pl-11`}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact-phone"
                                        className="mb-2 block text-sm font-semibold text-navy"
                                    >
                                        Phone Number
                                    </label>
                                    <div className="relative">
                                        <Phone
                                            size={17}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                        <input
                                            id="contact-phone"
                                            name="phone"
                                            type="tel"
                                            autoComplete="tel"
                                            maxLength={20}
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="Enter phone number"
                                            className={`${inputClass} pl-11`}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact-category"
                                        className="mb-2 block text-sm font-semibold text-navy"
                                    >
                                        Enquiry Type *
                                    </label>
                                    <div className="relative">
                                        <ClipboardList
                                            size={17}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                        <select
                                            id="contact-category"
                                            name="category"
                                            required
                                            value={formData.category}
                                            onChange={handleChange}
                                            className={`${inputClass} appearance-none pl-11`}
                                        >
                                            <option value="" disabled>
                                                Select enquiry type
                                            </option>
                                            <option value="student-parent">
                                                Student / Parent
                                            </option>
                                            <option value="school-educator">
                                                School / Educator
                                            </option>
                                            <option value="volunteer">
                                                Volunteer
                                            </option>
                                            <option value="institutional-partner">
                                                Institutional Partnership
                                            </option>
                                            <option value="general">
                                                General Enquiry
                                            </option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-subject"
                                    className="mb-2 block text-sm font-semibold text-navy"
                                >
                                    Subject
                                </label>
                                <input
                                    id="contact-subject"
                                    name="subject"
                                    type="text"
                                    maxLength={150}
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Brief subject of your enquiry"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-message"
                                    className="mb-2 block text-sm font-semibold text-navy"
                                >
                                    Your Message *
                                </label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    required
                                    minLength={10}
                                    maxLength={3000}
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell us how we can help..."
                                    className={`${inputClass} resize-y`}
                                />
                                <p className="mt-2 text-right text-xs text-slate-400">
                                    {formData.message.length}/3000 characters
                                </p>
                            </div>

                            <button
                                type="submit"
                                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-teal px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-dark-teal"
                            >
                                Submit Enquiry
                                <Send
                                    size={17}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </button>

                            <p className="text-center text-xs leading-5 text-slate-400">
                                Your information should only be used to respond
                                to your enquiry, in accordance with the Foundation's
                                privacy practices.
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactFormSection;
