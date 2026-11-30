
import { useState } from "react";
import {
    ChevronDown,
    CircleHelp,
    MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
    {
        question: "Who can partner with ScaleZen Foundation?",
        answer:
            "Schools, educational institutions, NGOs, community organisations, colleges and companies can express interest in collaborating with ScaleZen Foundation. Each proposal is considered based on its suitability and alignment with the Foundation's educational objectives.",
    },
    {
        question: "What types of partnerships can we explore?",
        answer:
            "Potential areas include student outreach, educational programme support, academic mentoring, digital learning resources, community engagement and institutional collaboration. The specific scope will depend on programme priorities and available resources.",
    },
    {
        question: "How can a school or NGO collaborate with the Foundation?",
        answer:
            "Schools and NGOs can contact the Foundation to discuss student outreach, community awareness and educational support opportunities. The proposed activities and responsibilities will be discussed before any collaboration begins.",
    },
    {
        question: "Can companies approach the Foundation for CSR partnerships?",
        answer:
            "Yes. Companies and CSR teams can express interest in discussing educational sponsorship and institutional collaboration. Formal CSR funding arrangements will be considered only after the Foundation meets the applicable registration and compliance requirements.",
    },
    {
        question: "Is there a fee to become a partner?",
        answer:
            "Partnership arrangements depend on the nature and scope of the proposed collaboration. Any financial responsibilities, resource commitments or other terms will be discussed transparently and agreed upon before activities begin.",
    },
    {
        question: "Does submitting a partnership enquiry guarantee approval?",
        answer:
            "No. An enquiry is an expression of interest, not a confirmed partnership. Every proposal is subject to suitability review, organisational priorities, available resources and mutually agreed terms.",
    },
    {
        question: "Can individuals participate without representing an organisation?",
        answer:
            "Yes. Individuals interested in volunteering or contributing their skills can explore opportunities through our Get Involved page. Financial support enquiries can be directed through the Support Our Mission page once that facility is available.",
    },
    {
        question: "How can we initiate a partnership discussion?",
        answer:
            "You can contact the Foundation through the contact page and share your organisation's details, collaboration interests and proposed activities. The team can then explore whether a suitable opportunity exists.",
    },
];

const PartnerFAQSection = () => {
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
                        Partnership FAQs
                    </div>

                    <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                        Questions About
                        <span className="text-teal">
                            {" "}Partnering With Us?
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                        Find answers to common questions about partnership
                        opportunities, collaboration processes and working
                        with ScaleZen Foundation.
                    </p>
                </div>

                {/* FAQ Accordion */}
                <div className="mx-auto max-w-4xl space-y-4">
                    {faqs.map((faq, index) => {
                        const isOpen = activeIndex === index;
                        const answerId = `partner-faq-answer-${index}`;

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

                {/* Contact Support */}
                <div className="mx-auto mt-10 flex max-w-4xl flex-col items-center justify-between gap-5 rounded-2xl border border-teal/15 bg-light-teal/50 p-6 text-center sm:flex-row sm:text-left sm:p-8">
                    <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal">
                            <MessageCircle size={21} />
                        </div>

                        <div>
                            <h3 className="font-bold text-navy">
                                Have More Questions?
                            </h3>

                            <p className="mt-1 text-sm leading-6 text-slate-600">
                                Get in touch with us to discuss your
                                organisation's collaboration ideas.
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

export default PartnerFAQSection;
