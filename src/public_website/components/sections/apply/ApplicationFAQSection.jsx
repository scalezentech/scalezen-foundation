
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    ChevronDown,
    CircleHelp,
    MessageCircle,
} from "lucide-react";

const ApplicationFAQSection = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const faqs = [
        {
            question: "Who can apply for educational support?",
            answer:
                "Students who meet the eligibility requirements of a specific approved programme may apply. Requirements may include class, age, educational needs, financial circumstances and location. Each programme will have its own published eligibility criteria.",
        },
        {
            question: "Are applications currently open?",
            answer:
                "No. The Foundation is preparing its registration and programme framework. Applications will open only after a programme has been formally approved and its eligibility criteria and application dates have been announced.",
        },
        {
            question: "Is there an application fee?",
            answer:
                "There is no application fee planned. ScaleZen Foundation does not authorise anyone to collect money in exchange for an application or a promise of selection.",
        },
        {
            question: "Do I need to upload documents?",
            answer:
                "No supporting documents are planned for the initial application stage. If verification is necessary for a particular programme, the Foundation will communicate the requirements through an appropriate process.",
        },
        {
            question: "Can parents or guardians submit applications?",
            answer:
                "Yes. Parents and legal guardians will be able to assist students with their applications. For applicants who are minors, appropriate parent or guardian consent will be required.",
        },
        {
            question: "Does submitting an application guarantee selection?",
            answer:
                "No. Every application will be assessed against the published programme criteria and available capacity. Submitting an application does not guarantee approval or access to educational support.",
        },
        {
            question: "How can I check my application status?",
            answer:
                "Once the application portal is operational, applicants will be provided with a reference number and instructions for checking their application status. The process will be communicated when applications open.",
        },
        {
            question: "What happens if additional information is required?",
            answer:
                "The Foundation may contact the applicant or guardian to request relevant information. Applicants will be informed about what is needed and how to provide it securely.",
        },
        {
            question: "What support will selected students receive?",
            answer:
                "Support will depend on the approved programme. Potential initiatives may include learning materials, examination preparation resources, assessments, digital learning access and educational guidance. Specific benefits will be published before applications open.",
        },
    ];

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <CircleHelp size={16} />
                        Frequently Asked Questions
                    </span>

                    <h2 className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-4xl">
                        Questions About
                        <span className="block text-teal">
                            Student Applications
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600">
                        Find answers to common questions about eligibility,
                        applications, documents, selection and educational
                        support.
                    </p>
                </div>

                {/* FAQ Layout */}
                <div className="mx-auto mt-12 grid max-w-6xl gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">

                    {/* Contact Card */}
                    <div className="h-fit rounded-[28px] bg-off-white p-7 sm:p-8">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                            <MessageCircle size={24} />
                        </div>

                        <h3 className="mt-6 text-2xl font-bold text-navy">
                            Still Have Questions?
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-slate-600">
                            If you need clarification about future
                            educational opportunities or the application
                            process, contact the Foundation.
                        </p>

                        <Link
                            to="/contact"
                            className="mt-7 inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white transition hover:bg-dark-teal"
                        >
                            Contact Us
                            <ArrowRight size={16} />
                        </Link>

                        <div className="mt-8 border-t border-slate-200 pt-6">
                            <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                                Important Reminder
                            </p>

                            <p className="mt-3 text-sm leading-7 text-slate-500">
                                Applications are not currently open.
                                Please do not share student documents
                                or sensitive personal information
                                through unofficial channels.
                            </p>
                        </div>
                    </div>

                    {/* Accordion */}
                    <div className="space-y-3">
                        {faqs.map((faq, index) => {
                            const isOpen = activeIndex === index;

                            return (
                                <div
                                    key={faq.question}
                                    className={`overflow-hidden rounded-2xl border transition-colors ${
                                        isOpen
                                            ? "border-teal/25 bg-light-teal/30"
                                            : "border-slate-200 bg-white"
                                    }`}
                                >
                                    <button
                                        type="button"
                                        onClick={() => toggleFAQ(index)}
                                        aria-expanded={isOpen}
                                        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                                    >
                                        <span className="text-sm font-semibold leading-6 text-navy sm:text-base">
                                            {faq.question}
                                        </span>

                                        <span
                                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                                                isOpen
                                                    ? "bg-teal text-white"
                                                    : "bg-light-teal text-teal"
                                            }`}
                                        >
                                            <ChevronDown
                                                size={17}
                                                className={`transition-transform ${
                                                    isOpen ? "rotate-180" : ""
                                                }`}
                                            />
                                        </span>
                                    </button>

                                    {isOpen && (
                                        <div className="px-5 pb-5 sm:px-6">
                                            <div className="border-t border-teal/10 pt-4">
                                                <p className="text-sm leading-7 text-slate-600">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ApplicationFAQSection;
