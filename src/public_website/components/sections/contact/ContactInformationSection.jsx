
import {
    Mail,
    Phone,
    MapPin,
    Clock,
    ArrowUpRight,
    MessageCircle,
    Globe,
} from "lucide-react";

const contactDetails = [
    {
        icon: Mail,
        title: "Email Enquiries",
        description: "For general questions and information.",
        value: "Add official email address",
        href: null,
    },
    {
        icon: Phone,
        title: "Phone Enquiries",
        description: "For direct communication with our team.",
        value: "Add official phone number",
        href: null,
    },
    {
        icon: MapPin,
        title: "Office Location",
        description: "Connect with the Foundation's team.",
        value: "Add verified office address",
        href: null,
    },
];

const communicationHours = [
    { day: "Monday – Friday", time: "Add working hours" },
    { day: "Saturday", time: "Add working hours" },
    { day: "Sunday", time: "Confirm availability" },
];

const ContactInformationSection = () => {
    return (
        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mx-auto max-w-[1320px]">

                {/* Heading */}
                <div className="mb-12 max-w-2xl">
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-light-teal px-4 py-2 text-xs font-semibold tracking-wide text-teal">
                        <Globe size={15} />
                        Contact Information
                    </span>

                    <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                        Stay Connected
                        <span className="text-teal"> With Our Team.</span>
                    </h2>

                    <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
                        Find the appropriate communication channel for your
                        questions, requests, and collaboration enquiries.
                    </p>
                </div>

                {/* Contact Details */}
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                    {contactDetails.map((detail) => {
                        const Icon = detail.icon;

                        return (
                            <div
                                key={detail.title}
                                className="rounded-2xl border border-slate-200 bg-off-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-[0_16px_35px_-22px_rgba(21,78,86,0.3)] sm:p-7"
                            >
                                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                                    <Icon size={23} strokeWidth={1.8} />
                                </div>

                                <h3 className="text-lg font-bold text-navy">
                                    {detail.title}
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-slate-600">
                                    {detail.description}
                                </p>

                                <div className="mt-5 border-t border-slate-200 pt-5">
                                    {detail.href ? (
                                        <a
                                            href={detail.href}
                                            className="inline-flex items-center gap-2 break-all text-sm font-semibold text-teal hover:text-dark-teal"
                                        >
                                            {detail.value}
                                            <ArrowUpRight size={15} />
                                        </a>
                                    ) : (
                                        <p className="text-sm font-semibold text-slate-500">
                                            {detail.value}
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Communication Hours */}
                <div className="mt-8 grid gap-8 rounded-2xl border border-slate-200 bg-off-white p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:p-10">
                    <div>
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                            <Clock size={23} />
                        </div>

                        <h3 className="text-xl font-bold text-navy">
                            Communication Hours
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-slate-600">
                            Reach out during the Foundation's working hours.
                            Response times may vary depending on the nature
                            and volume of enquiries.
                        </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                        {communicationHours.map((item, index) => (
                            <div
                                key={item.day}
                                className={`flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${
                                    index !== communicationHours.length - 1
                                        ? "border-b border-slate-100"
                                        : ""
                                }`}
                            >
                                <span className="text-sm font-semibold text-navy">
                                    {item.day}
                                </span>

                                <span className="text-sm text-slate-500">
                                    {item.time}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Note */}
                <div className="mt-8 flex items-start gap-3 rounded-2xl border border-teal/15 bg-mint p-5 sm:items-center sm:p-6">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-teal">
                        <MessageCircle size={19} />
                    </div>

                    <p className="text-sm leading-6 text-slate-600">
                        <span className="font-semibold text-navy">
                            Need assistance?
                        </span>{" "}
                        Use the enquiry form above if you are unsure which
                        communication channel is appropriate.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ContactInformationSection;
