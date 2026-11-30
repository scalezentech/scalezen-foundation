
import { useState } from "react";
import {
    ChevronDown,
    CircleHelp,
    MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
    {
        question: "What is the purpose of ScaleZen Foundation's CSR partnerships?",
        answer:
            "ScaleZen Foundation aims to collaborate with organisations interested in expanding educational access, supporting students from financially disadvantaged backgrounds and developing meaningful learning opportunities through appropriate initiatives.",
    },
    {
        question: "Can companies currently provide CSR funding to the Foundation?",
        answer:
            "The Foundation is currently in its pre-registration stage. Companies can express interest in future collaboration, but formal CSR funding arrangements should only be considered after legal registration and all applicable CSR eligibility and compliance requirements have been verified.",
    },
    {
        question: "Is ScaleZen Foundation currently CSR-1 registered?",
        answer:
            "CSR-1 registration has not yet been confirmed. The Foundation will communicate its verified legal and regulatory status before entering into any formal CSR funding arrangement.",
    },
    {
        question: "What educational initiatives could companies support?",
        answer:
            "Potential areas include competitive examination preparation, digital learning resources, practice assessments, student mentorship, academic guidance and school or community outreach. The actual scope will depend on programme approval, available resources and applicable requirements.",
    },
    {
        question: "Can a company sponsor a specific number of students?",
        answer:
            "Student sponsorship models may be explored after programme requirements and delivery capacity are established. Any beneficiary numbers, budgets, eligibility criteria and reporting commitments would need to be documented and mutually agreed upon.",
    },
    {
        question: "Will companies receive programme progress reports?",
        answer:
            "Reporting arrangements can be discussed for future approved collaborations. Reports should be based on verified programme records and agreed indicators, while protecting student and guardian privacy.",
    },
    {
        question: "Can we discuss a potential partnership before registration?",
        answer:
            "Yes. Organisations can express interest and discuss their educational priorities with the Foundation. Such discussions do not constitute a CSR funding commitment, formal partnership or assurance of future eligibility.",
    },
    {
        question: "How can our CSR team initiate a discussion?",
        answer:
            "Your organisation can contact the Foundation through the contact page and select the relevant partnership enquiry category, where available. You can share your organisation's interests and preferred areas of collaboration for an initial discussion.",
    },
];

const CSRFAQSection = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const toggleFAQ = (index) => {
        setActiveIndex((current) =>
            current === index ? null : index
        );
    };

    return (
        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mx-auto max-w-[1320px]">

                {/* Section Heading */}
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <CircleHelp size={16} />
                        CSR Partnership FAQs
                    </div>

                    <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                        Important Questions,
                        <span className="text-teal">
                            {" "}Clear Answers.
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                        Find answers to common questions about corporate
                        collaboration, potential educational initiatives,
                        registration and future CSR funding arrangements.
                    </p>
                </div>

                {/* FAQ Accordion */}
                <div className="mx-auto max-w-4xl space-y-4">
                    {faqs.map((faq, index) => {
                        const isOpen = activeIndex === index;
                        const answerId = `csr-faq-answer-${index}`;

                        return (
                            <div
                                key={faq.question}
                                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                                    isOpen
                                        ? "border-teal/30 bg-off-white"
                                        : "border-slate-200 bg-white"
                                }`}
                            >
                                <button
                                    type="button"
                                    onClick={() => toggleFAQ(index)}
                                    aria-expanded={isOpen}
                                    aria-controls={answerId}
                                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7"
                                >
                                    <span className="flex items-start gap-4">
                                        <span className="mt-0.5 text-sm font-bold text-gold">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <span className="text-base font-semibold leading-7 text-navy sm:text-lg">
                                            {faq.question}
                                        </span>
                                    </span>

                                    <span
                                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                                            isOpen
                                                ? "rotate-180 bg-teal text-white"
                                                : "bg-light-teal text-teal"
                                        }`}
                                    >
                                        <ChevronDown size={19} />
                                    </span>
                                </button>

                                <div
                                    id={answerId}
                                    aria-hidden={!isOpen}
                                    inert={!isOpen}
                                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                                        isOpen
                                            ? "grid-rows-[1fr] opacity-100"
                                            : "grid-rows-[0fr] opacity-0"
                                    }`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="border-t border-slate-200 px-5 pb-6 pt-4 pl-[3.75rem] text-sm leading-7 text-slate-600 sm:px-7 sm:pl-[4.25rem] sm:text-base">
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Contact Panel */}
                <div className="mx-auto mt-10 flex max-w-4xl flex-col items-center justify-between gap-5 rounded-2xl border border-teal/15 bg-light-teal/50 p-6 text-center sm:flex-row sm:text-left sm:p-8">
                    <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal">
                            <MessageCircle size={21} />
                        </div>

                        <div>
                            <h3 className="font-bold text-navy">
                                Interested in a CSR Discussion?
                            </h3>

                            <p className="mt-1 text-sm leading-6 text-slate-600">
                                Connect with us to discuss your organisation's
                                educational priorities and potential areas
                                of collaboration.
                            </p>
                        </div>
                    </div>

                    <Link
                        to="/contact"
                        className="inline-flex shrink-0 items-center justify-center rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-dark-teal"
                    >
                        Contact Us
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default CSRFAQSection;
