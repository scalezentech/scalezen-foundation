
import { useState } from "react";
import {
    ChevronDown,
    CircleHelp,
    ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
    {
        question: "What kind of resources will be available?",
        answer:
            "The Foundation aims to publish study materials, examination guidance, practice questions, assessment resources, digital learning content, and educational updates as they become available.",
    },
    {
        question: "Are all resources free to access?",
        answer:
            "Access conditions will be clearly mentioned with each resource. Educational resources published as free Foundation support will be available without a fee, subject to any stated eligibility or access requirements.",
    },
    {
        question: "Can students from any class use these resources?",
        answer:
            "Resource suitability will depend on the material and the educational level it is designed for. The relevant class, subject, or examination will be mentioned wherever applicable.",
    },
    {
        question: "Will resources be available in Marathi?",
        answer:
            "The Foundation aims to support both English and Marathi audiences. Language availability will depend on the individual resource. Hindi support may be introduced later.",
    },
    {
        question: "Can parents and teachers use these resources?",
        answer:
            "Yes. Resources intended for general educational guidance may also help parents and educators support students. Specific access conditions will be mentioned with each resource.",
    },
    {
        question: "How often will new resources be added?",
        answer:
            "Resources will be added progressively as content is developed and reviewed. Check this page and the Foundation's official updates for new publications.",
    },
    {
        question: "I cannot find the resource I need. What should I do?",
        answer:
            "You can contact the Foundation and describe the resource or guidance you are looking for. The team can clarify what is currently available and whether relevant support is planned.",
    },
    {
        question: "Does using a resource guarantee admission or exam success?",
        answer:
            "No. Learning materials and practice resources are intended to support preparation. They do not guarantee examination results, admission, scholarships, or selection.",
    },
];

const ResourcesFAQSection = () => {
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
                        Questions About Our
                        <span className="text-teal"> Resources.</span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                        Find answers to common questions about educational materials,
                        resource availability, access, and learning support.
                    </p>
                </div>

                {/* FAQ Accordion */}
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

                {/* Contact Link */}
                <div className="mt-10 text-center">
                    <p className="mb-4 text-sm text-slate-600">
                        Still have questions about learning resources?
                    </p>

                    <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-dark-teal"
                    >
                        Contact the Foundation
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ResourcesFAQSection;
