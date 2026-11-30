
import { useState } from "react";
import {
    ArrowUpRight,
    ChevronDown,
    CircleHelp,
    MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
    {
        question: "How can I get involved with ScaleZen Foundation?",
        answer:
            "You can express your interest through school partnerships, volunteering, or institutional collaborations. Contact our team and share how you would like to contribute. We can then discuss opportunities based on the Foundation's current needs.",
    },
    {
        question: "Can schools partner with the Foundation?",
        answer:
            "Yes. Schools and educators can contact us to explore opportunities such as sharing information about educational initiatives, helping eligible students understand available programs, and coordinating outreach activities.",
    },
    {
        question: "Can I volunteer if I do not have teaching experience?",
        answer:
            "Teaching experience is not necessarily required for every opportunity. Depending on current needs, relevant skills, professional experience, and willingness to contribute may also be valuable.",
    },
    {
        question: "What can institutions contribute?",
        answer:
            "Institutions can explore educational collaborations, outreach support, expertise, and other contributions aligned with approved Foundation initiatives. The nature of each collaboration depends on mutual agreement and available resources.",
    },
    {
        question: "Is there a formal application process for volunteers?",
        answer:
            "You can begin by contacting the Foundation and sharing your interests, skills, and availability. Any further selection or onboarding process will depend on the nature of the opportunity and the Foundation's requirements.",
    },
    {
        question: "Does submitting an enquiry guarantee a partnership?",
        answer:
            "No. An enquiry is an initial expression of interest. Potential collaborations are discussed and evaluated based on alignment with the Foundation's mission, current priorities, capacity, and mutual agreement.",
    },
    {
        question: "Can I support the Foundation financially?",
        answer:
            "Financial contributions should only be made through officially approved channels and initiatives. Please contact the Foundation for verified information before making any contribution. Do not transfer money to unofficial individuals or accounts.",
    },
    {
        question: "How can I contact the Foundation about collaboration?",
        answer:
            "Visit our Contact page and share your enquiry with relevant details about yourself or your institution, your interests, and the type of collaboration you would like to explore.",
    },
];

const GetInvolvedFAQSection = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section
            id="get-involved-faq"
            className="bg-off-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
            <div className="mx-auto max-w-[1320px]">

                {/* Section Heading */}
                <div className="mb-12 text-center lg:mb-14">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <CircleHelp size={16} />
                        Frequently Asked Questions
                    </div>

                    <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                        Have Questions About
                        <span className="block text-teal">
                            Getting Involved?
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-7 text-slate-600">
                        Find answers to common questions about volunteering,
                        school partnerships, and working with ScaleZen
                        Foundation.
                    </p>
                </div>

                {/* FAQ List */}
                <div className="mx-auto max-w-4xl space-y-3">
                    {faqs.map((faq, index) => {
                        const isOpen = activeIndex === index;
                        const buttonId = `involved-faq-button-${index}`;
                        const answerId = `involved-faq-answer-${index}`;

                        return (
                            <article
                                key={faq.question}
                                className={`overflow-hidden rounded-2xl border bg-white transition-colors duration-300 ${
                                    isOpen
                                        ? "border-teal/30 shadow-[0_10px_30px_-24px_rgba(14,59,66,0.4)]"
                                        : "border-slate-200 hover:border-teal/20"
                                }`}
                            >
                                <h3>
                                    <button
                                        id={buttonId}
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={answerId}
                                        onClick={() =>
                                            setActiveIndex(
                                                isOpen ? -1 : index
                                            )
                                        }
                                        className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7"
                                    >
                                        <span className="flex items-start gap-4">
                                            <span
                                                className={`mt-0.5 text-sm font-bold ${
                                                    isOpen
                                                        ? "text-gold"
                                                        : "text-slate-300"
                                                }`}
                                            >
                                                {String(index + 1).padStart(
                                                    2,
                                                    "0"
                                                )}
                                            </span>

                                            <span
                                                className={`text-[15px] font-semibold leading-6 sm:text-base ${
                                                    isOpen
                                                        ? "text-teal"
                                                        : "text-navy"
                                                }`}
                                            >
                                                {faq.question}
                                            </span>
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
                                </h3>

                                <div
                                    id={answerId}
                                    role="region"
                                    aria-labelledby={buttonId}
                                    inert={!isOpen}
                                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                                        isOpen
                                            ? "grid-rows-[1fr] opacity-100"
                                            : "grid-rows-[0fr] opacity-0"
                                    }`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="px-5 pb-6 pl-14 text-sm leading-7 text-slate-600 sm:px-7 sm:pl-16">
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Contact Prompt */}
                <div className="mx-auto mt-10 flex max-w-4xl flex-col gap-5 rounded-2xl border border-teal/15 bg-light-teal/50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                    <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal">
                            <MessageCircle size={21} />
                        </div>

                        <div>
                            <h3 className="font-semibold text-navy">
                                Still Have Questions?
                            </h3>

                            <p className="mt-1 text-sm leading-6 text-slate-600">
                                Contact our team to discuss how you can
                                contribute to our initiatives.
                            </p>
                        </div>
                    </div>

                    <Link
                        to="/contact"
                        className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-teal"
                    >
                        Contact Us
                        <ArrowUpRight
                            size={17}
                            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default GetInvolvedFAQSection;
