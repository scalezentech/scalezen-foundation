
import {
    MessageCircle,
    Search,
    ClipboardCheck,
    Handshake,
    Sprout,
    ArrowRight,
} from "lucide-react";

const partnershipSteps = [
    {
        number: "01",
        icon: MessageCircle,
        title: "Start a Conversation",
        description:
            "Share information about your organisation, its objectives and your interest in working with ScaleZen Foundation.",
        highlight: "Initial Enquiry",
    },
    {
        number: "02",
        icon: Search,
        title: "Explore Opportunities",
        description:
            "Discuss potential areas of collaboration, understand programme priorities and identify opportunities that align with shared goals.",
        highlight: "Understanding Needs",
    },
    {
        number: "03",
        icon: ClipboardCheck,
        title: "Review & Plan",
        description:
            "Evaluate the proposed collaboration, available resources, responsibilities and practical requirements.",
        highlight: "Planning Together",
    },
    {
        number: "04",
        icon: Handshake,
        title: "Agree on Collaboration",
        description:
            "Establish mutually agreed objectives, responsibilities, timelines and terms before beginning any partnership activities.",
        highlight: "Mutual Agreement",
    },
    {
        number: "05",
        icon: Sprout,
        title: "Collaborate & Grow",
        description:
            "Work together on approved activities, review progress and identify opportunities to strengthen the collaboration.",
        highlight: "Working Together",
    },
];

const PartnershipProcessSection = () => {
    return (
        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mx-auto max-w-[1320px]">

                {/* Section Heading */}
                <div className="mx-auto mb-14 max-w-3xl text-center">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <Handshake size={16} />
                        Our Partnership Process
                    </div>

                    <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                        From First Conversation to
                        <span className="text-teal">
                            {" "}Meaningful Collaboration.
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                        We believe effective partnerships begin with
                        understanding, clear communication and shared
                        objectives. Our approach helps both organisations
                        explore collaboration opportunities step by step.
                    </p>
                </div>

                {/* Process Steps */}
                <div className="relative">

                    {/* Desktop Connecting Line */}
                    <div className="absolute left-[10%] right-[10%] top-8 hidden h-px bg-teal/20 lg:block" />

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                        {partnershipSteps.map((step) => {
                            const Icon = step.icon;

                            return (
                                <article
                                    key={step.number}
                                    className="relative flex flex-col rounded-2xl border border-slate-200 bg-off-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                                >
                                    {/* Step Icon */}
                                    <div className="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-teal/15 bg-white text-teal shadow-sm">
                                        <Icon size={27} />
                                    </div>

                                    {/* Step Number */}
                                    <span className="mb-3 text-xs font-bold tracking-[0.2em] text-gold">
                                        STEP {step.number}
                                    </span>

                                    {/* Step Content */}
                                    <h3 className="text-lg font-bold leading-7 text-navy">
                                        {step.title}
                                    </h3>

                                    <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                                        {step.description}
                                    </p>

                                    {/* Highlight */}
                                    <div className="mt-6 border-t border-slate-200 pt-4">
                                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-teal">
                                            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                                            {step.highlight}
                                        </span>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom Information */}
                <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-teal/15 bg-light-teal/50 p-6 sm:flex-row sm:items-center sm:p-8">
                    <div className="max-w-2xl">
                        <h3 className="text-lg font-bold text-navy">
                            Have a Collaboration Idea?
                        </h3>

                        <p className="mt-2 text-sm leading-7 text-slate-600">
                            Tell us about your organisation and the kind
                            of educational collaboration you have in mind.
                            Our team can explore whether there is a suitable
                            opportunity to work together.
                        </p>
                    </div>

                    <a
                        href="/contact"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-teal px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-dark-teal"
                    >
                        Start a Conversation
                        <ArrowRight size={17} />
                    </a>
                </div>

                {/* Disclaimer */}
                <p className="mt-6 text-center text-xs leading-6 text-slate-500">
                    Submitting an enquiry does not guarantee partnership
                    approval. All collaborations are subject to suitability
                    review, available resources and mutually agreed terms.
                </p>

            </div>
        </section>
    );
};

export default PartnershipProcessSection;
