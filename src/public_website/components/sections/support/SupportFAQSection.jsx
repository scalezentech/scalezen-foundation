
import { useState } from "react";
import { ChevronDown, MessageCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
    {
        question: "What is the purpose of ScaleZen Foundation?",
        answer:
            "ScaleZen Foundation aims to expand access to educational opportunities for students facing financial and other barriers. Its proposed initiatives include competitive exam preparation, learning resources, digital learning support, assessments and student guidance.",
    },
    {
        question: "How can I support the Foundation?",
        answer:
            "You can express interest in volunteering, sharing your knowledge, supporting school outreach, connecting with communities or contributing professional expertise. Visit our Get Involved page to explore participation opportunities.",
    },
    {
        question: "Can I make a financial contribution right now?",
        answer:
            "Financial contributions are not currently being accepted through this website. The Foundation is preparing for registration, and any future contribution process will be introduced only after the relevant registration, eligibility and compliance requirements have been verified.",
    },
    {
        question: "Will I receive tax benefits for supporting the Foundation?",
        answer:
            "No tax-benefit claim is being made at this stage. Any applicable tax benefits can only be communicated after the Foundation obtains the relevant approvals and meets the applicable legal requirements.",
    },
    {
        question: "Can I volunteer as a teacher or mentor?",
        answer:
            "We welcome expressions of interest from people who would like to contribute academic knowledge, mentorship, career guidance or other relevant expertise. Actual opportunities will depend on programme planning, suitability and safeguarding requirements.",
    },
    {
        question: "Can I recommend a student or school?",
        answer:
            "You can contact us with information about schools or communities that may benefit from future educational initiatives. Student participation will depend on approved programmes, eligibility criteria, capacity and appropriate consent procedures.",
    },
    {
        question: "How will I know how support is being used?",
        answer:
            "For future approved initiatives, we aim to maintain appropriate documentation and communicate verified programme activities and outcomes. Reporting arrangements will depend on the nature of each initiative and applicable requirements.",
    },
    {
        question: "Does expressing interest guarantee a partnership or opportunity?",
        answer:
            "No. An expression of interest is only an initial enquiry. Any volunteering role, collaboration or future support arrangement will require separate review, suitability checks where relevant and confirmation by the Foundation.",
    },
];

const SupportFAQSection = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const toggleFAQ = (index) => {
        setActiveIndex((current) => current === index ? null : index);
    };

    return (
        <section className="bg-off-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mx-auto max-w-[1000px]">

                {/* Heading */}
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <MessageCircle size={16} />
                        Frequently Asked Questions
                    </div>

                    <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                        Questions About
                        <span className="text-teal"> Supporting Our Mission?</span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                        Here are answers to common questions about
                        getting involved, future financial support
                        and the Foundation's initiatives.
                    </p>
                </div>

                {/* FAQ Accordion */}
                <div className="space-y-4">
                    {faqs.map((faq, index) => {
                        const isOpen = activeIndex === index;

                        return (
                            <div
                                key={faq.question}
                                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                                    isOpen
                                        ? "border-teal/30 shadow-md"
                                        : "border-slate-200"
                                }`}
                            >
                                <button
                                    type="button"
                                    onClick={() => toggleFAQ(index)}
                                    aria-expanded={isOpen}
                                    aria-controls={`support-faq-answer-${index}`}
                                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7"
                                >
                                    <span className="text-sm font-semibold leading-7 text-navy sm:text-base">
                                        {faq.question}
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
                                    id={`support-faq-answer-${index}`}
                                    hidden={!isOpen}
                                    className="px-5 pb-6 sm:px-7"
                                >
                                    <div className="border-t border-slate-100 pt-4">
                                        <p className="text-sm leading-8 text-slate-600">
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Contact CTA */}
                <div className="mt-12 rounded-2xl border border-teal/15 bg-white p-7 text-center sm:p-9">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                        <MessageCircle size={23} />
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-navy sm:text-2xl">
                        Still Have Questions?
                    </h3>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">
                        If you would like to understand our mission,
                        discuss volunteering or explore a possible
                        contribution, get in touch with our team.
                    </p>

                    <Link
                        to="/contact"
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-dark-teal"
                    >
                        Contact Us
                        <ArrowRight size={17} />
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default SupportFAQSection;
