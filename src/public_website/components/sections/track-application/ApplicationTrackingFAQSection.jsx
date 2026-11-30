
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    ChevronDown,
    CircleHelp,
    MessageCircle,
} from "lucide-react";

const ApplicationTrackingFAQSection = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const faqs = [
        {
            question: "How can I track my application?",
            answer:
                "Once the tracking portal is operational, you will be able to enter your application reference number and complete the required verification process to view your application status.",
        },
        {
            question: "Where can I find my application reference number?",
            answer:
                "A unique reference number will be provided after a successful application submission. Applicants will receive instructions explaining how to keep and use this reference.",
        },
        {
            question: "Are applications and tracking currently available?",
            answer:
                "No. The Foundation is preparing its registration and programme framework. Applications and the tracking portal are not currently operational. Both will be announced when ready.",
        },
        {
            question: "What should I do if my application status does not change?",
            answer:
                "Application reviews may take time depending on programme requirements and application volume. If your status remains unchanged beyond the communicated review period, contact the Foundation through its official contact channel.",
        },
        {
            question: "What does More Information Required mean?",
            answer:
                "It means the Foundation needs additional information or clarification before continuing the review. Follow the official instructions provided with the status update.",
        },
        {
            question: "Does Approved mean my programme access is active?",
            answer:
                "Not necessarily. Approval and access activation are separate stages. Follow the programme-specific instructions to understand when and how your educational support will become available.",
        },
        {
            question: "Can a parent or guardian track a student's application?",
            answer:
                "Yes, where authorised. Parents or legal guardians should follow the verification instructions provided for the application, particularly when the student is a minor.",
        },
        {
            question: "What should I do if I lose my reference number?",
            answer:
                "Once the tracking system is operational, the Foundation will provide an appropriate recovery or support process. You may be asked to verify your identity or guardian relationship before information is shared.",
        },
        {
            question: "Is my application information secure?",
            answer:
                "The tracking system should use appropriate access controls and verification measures to protect student information. Applicants should never share their reference number or verification credentials with unauthorised people.",
        },
        {
            question: "Can I change my application after submitting it?",
            answer:
                "Any correction or update process will be communicated when applications open. Applicants should not submit duplicate applications unless the Foundation specifically instructs them to do so.",
        },
    ];

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="bg-off-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <CircleHelp size={16} />
                        Tracking FAQs
                    </span>

                    <h2 className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-4xl">
                        Common Questions About
                        <span className="block text-teal">
                            Application Tracking
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600">
                        Find answers about application references,
                        status updates, verification and what to
                        expect after submitting an application.
                    </p>
                </div>

                {/* FAQ Layout */}
                <div className="mx-auto mt-12 grid max-w-6xl gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">

                    {/* Contact Card */}
                    <div className="h-fit rounded-[28px] bg-white p-7 shadow-sm sm:p-8">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                            <MessageCircle size={24} />
                        </div>

                        <h3 className="mt-6 text-2xl font-bold text-navy">
                            Need More Help?
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-slate-600">
                            If you have questions about the application
                            process, programme eligibility or future
                            tracking facilities, get in touch with us.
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
                                Security Reminder
                            </p>

                            <p className="mt-3 text-sm leading-7 text-slate-500">
                                Never share your application reference,
                                passwords or verification codes with
                                unauthorised people.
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
                                            ? "border-teal/25 bg-white"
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
                                            <div className="border-t border-slate-100 pt-4">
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

export default ApplicationTrackingFAQSection;
