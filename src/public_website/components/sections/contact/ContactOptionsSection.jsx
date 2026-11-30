
import {
    ArrowUpRight,
    GraduationCap,
    School,
    Handshake,
    ArrowRight,
    MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

const contactOptions = [
    {
        number: "01",
        icon: GraduationCap,
        title: "Students & Parents",
        description:
            "Have questions about educational initiatives, eligibility, applications, or available learning support? Reach out to our team for guidance.",
        topics: [
            "Program information",
            "Application-related queries",
            "Learning support",
        ],
        linkText: "Explore Programs",
        link: "/programs",
    },
    {
        number: "02",
        icon: School,
        title: "Schools & Educators",
        description:
            "Interested in helping students access educational opportunities? Connect with us to discuss school outreach and possible collaboration.",
        topics: [
            "School partnerships",
            "Student outreach",
            "Educational initiatives",
        ],
        linkText: "Get Involved",
        link: "/get-involved",
    },
    {
        number: "03",
        icon: Handshake,
        title: "Partners & Organisations",
        description:
            "Looking to contribute expertise, resources, or institutional support? We welcome conversations about responsible collaboration.",
        topics: [
            "Institutional partnerships",
            "Volunteer opportunities",
            "Collaboration proposals",
        ],
        linkText: "Explore Opportunities",
        link: "/get-involved",
    },
];

const ContactOptionsSection = () => {
    return (
        <section
            id="contact-options"
            className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
            <div className="mx-auto max-w-[1320px]">

                {/* Section Heading */}
                <div className="mb-12 flex flex-col gap-5 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-light-teal px-4 py-2 text-xs font-semibold tracking-wide text-teal">
                            <MessageCircle size={15} />
                            How Can We Help?
                        </span>

                        <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                            The Right Conversation
                            <span className="text-teal"> Starts Here.</span>
                        </h2>
                    </div>

                    <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                        Choose the category that best describes your enquiry.
                        This helps us understand your needs and direct your
                        conversation appropriately.
                    </p>
                </div>

                {/* Contact Cards */}
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                    {contactOptions.map((option) => {
                        const Icon = option.icon;

                        return (
                            <article
                                key={option.number}
                                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-off-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-[0_16px_35px_-22px_rgba(21,78,86,0.3)] sm:p-7"
                            >
                                <div className="mb-6 flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                                        <Icon size={23} strokeWidth={1.8} />
                                    </div>

                                    <span className="text-sm font-semibold tracking-wider text-slate-300">
                                        {option.number}
                                    </span>
                                </div>

                                <h3 className="mb-3 text-xl font-bold text-navy">
                                    {option.title}
                                </h3>

                                <p className="mb-6 text-sm leading-7 text-slate-600">
                                    {option.description}
                                </p>

                                <div className="mb-7 mt-auto border-t border-slate-200 pt-5">
                                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-teal">
                                        Enquiry Areas
                                    </p>

                                    <ul className="space-y-2">
                                        {option.topics.map((topic) => (
                                            <li
                                                key={topic}
                                                className="flex items-center gap-2 text-sm text-slate-600"
                                            >
                                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                                                {topic}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <Link
                                    to={option.link}
                                    className="inline-flex items-center justify-between border-t border-slate-200 pt-5 text-sm font-semibold text-teal transition-colors duration-300 hover:text-dark-teal"
                                >
                                    {option.linkText}
                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-light-teal transition-all duration-300 group-hover:bg-teal group-hover:text-white">
                                        <ArrowUpRight size={17} />
                                    </span>
                                </Link>
                            </article>
                        );
                    })}
                </div>

                {/* Supporting Note */}
                <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-teal/15 bg-mint p-5 sm:flex-row sm:items-center sm:p-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal">
                        <MessageCircle size={21} />
                    </div>

                    <div className="flex-1">
                        <h3 className="text-base font-bold text-navy">
                            Not Sure Where to Start?
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-slate-600">
                            You can send a general enquiry and briefly explain
                            what you need. Our team can help direct your query.
                        </p>
                    </div>

                    <Link
                        to="/contact"
                        className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-teal transition-colors hover:text-dark-teal"
                    >
                        General Enquiry
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ContactOptionsSection;
