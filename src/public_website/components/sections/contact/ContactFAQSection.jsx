
import { useState } from "react";
import {
    ChevronDown,
    CircleHelp,
    ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
    {
        question: "How can I contact ScaleZen Foundation?",
        answer:
            "You can use the enquiry form on this page to contact the Foundation. Select the enquiry category that best describes your requirement and provide the relevant details.",
    },
    {
        question: "How long does it take to receive a response?",
        answer:
            "Response times may vary depending on the nature and volume of enquiries. The Foundation's verified communication hours and response expectations should be followed once published.",
    },
    {
        question: "Can students or parents ask about programs?",
        answer:
            "Yes. Students and parents can contact the Foundation to ask about educational initiatives, eligibility criteria, application procedures, and available learning support.",
    },
    {
        question: "How can a school express interest in collaborating?",
        answer:
            "Schools and educators can submit an enquiry describing their institution, the students they support, and the type of collaboration they would like to explore.",
    },
    {
        question: "Can organisations propose a partnership?",
        answer:
            "Yes. Organisations can contact the Foundation with details about their expertise, proposed contribution, and areas of shared educational interest. Any collaboration will depend on review and mutual agreement.",
    },
    {
        question: "Can I check my application status through this page?",
        answer:
            "This contact page is intended for general enquiries. If you have already submitted a program application, use the Foundation's application tracking facility when available.",
    },
    {
        question: "What information should I include in my enquiry?",
        answer:
            "Provide your name, a valid email address, enquiry category, and a clear description of your question. Avoid sending passwords, financial information, or sensitive identity documents through the general enquiry form.",
    },
    {
        question: "Does sending an enquiry guarantee program admission or partnership?",
        answer:
            "No. An enquiry is only an initial communication. Program selection follows the relevant eligibility and review process, while partnerships require separate assessment and agreement.",
    },
];

const ContactFAQSection = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="bg-off-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mx-auto max-w-[1320px]">

                {/* Heading */}
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-light-teal px-4 py-2 text-xs font-semibold tracking-wide text-teal">
                        <CircleHelp size={15} />
                        Frequently Asked Questions
                    </span>

                    <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                        Before You
                        <span className="text-teal"> Reach Out.</span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                        Find answers to common questions about contacting the
                        Foundation, submitting enquiries, and exploring
                        opportunities for support and collaboration.
                    </p>
                </div>

                {/* Accordion */}
                <div className="mx-auto w-full max-w-4xl space-y-4">
                    {faqs.map((faq, index) => {
                        const isOpen = activeIndex === index;

                        return (
                            <div
                                key={faq.question}
                                className={`overflow-hidden rounded-2xl border bg-white transition-colors duration-300 ${
                                    isOpen
                                        ? "border-teal/30 shadow-[0_12px_30px_-24px_rgba(21,78,86,0.35)]"
                                        : "border-slate-200"
                                }`}
                            >
                                <button
                                    type="button"
                                    onClick={() =>
                                        setActiveIndex(isOpen ? null : index)
                                    }
                                    aria-expanded={isOpen}
                                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7"
                                >
                                    <span className="text-sm font-semibold leading-6 text-navy sm:text-base">
                                        {faq.question}
                                    </span>

                                    <span
                                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                                            isOpen
                                                ? "rotate-180 bg-teal text-white"
                                                : "bg-light-teal text-teal"
                                        }`}
                                    >
                                        <ChevronDown size={17} />
                                    </span>
                                </button>

                                <div
                                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                                        isOpen
                                            ? "grid-rows-[1fr] opacity-100"
                                            : "grid-rows-[0fr] opacity-0"
                                    }`}
                                    inert={!isOpen}
                                >
                                    <div className="overflow-hidden">
                                        <div className="border-t border-slate-100 px-5 pb-5 pt-4 sm:px-7">
                                            <p className="text-sm leading-7 text-slate-600">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="mt-10 text-center">
                    <p className="mb-4 text-sm text-slate-600">
                        Still have a question? Our enquiry form is available
                        for general questions and collaboration requests.
                    </p>

                    <Link
                        to="/contact#contact-form"
                        className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-dark-teal"
                    >
                        Send an Enquiry
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ContactFAQSection;
