
import {
    GraduationCap,
    BookOpen,
    Laptop,
    Users,
    Building2,
    Handshake,
    ArrowUpRight,
    CheckCircle2,
} from "lucide-react";

const supportModels = [
    {
        number: "01",
        icon: GraduationCap,
        title: "Educational Programme Support",
        description:
            "Explore supporting defined educational initiatives designed to improve access to learning and competitive examination preparation.",
        examples: [
            "Scholarship examination preparation",
            "Navodaya entrance preparation",
            "Structured student learning initiatives",
        ],
    },
    {
        number: "02",
        icon: BookOpen,
        title: "Learning Resource Sponsorship",
        description:
            "Contribute towards developing and making relevant educational content and learning resources accessible to eligible students.",
        examples: [
            "Digital study materials",
            "Recorded educational lessons",
            "Practice and assessment resources",
        ],
    },
    {
        number: "03",
        icon: Laptop,
        title: "Digital Learning Initiatives",
        description:
            "Explore technology-enabled learning support that can help students access educational opportunities through digital platforms.",
        examples: [
            "Digital learning access",
            "Online practice opportunities",
            "Technology-enabled academic support",
        ],
    },
    {
        number: "04",
        icon: Users,
        title: "Student Development Support",
        description:
            "Help explore initiatives that encourage academic growth, awareness and guidance for students from underserved communities.",
        examples: [
            "Mentorship opportunities",
            "Career awareness sessions",
            "Academic guidance activities",
        ],
    },
    {
        number: "05",
        icon: Building2,
        title: "School & Community Initiatives",
        description:
            "Collaborate on outreach activities that help schools and communities connect students with appropriate educational support.",
        examples: [
            "School-based outreach",
            "Community awareness activities",
            "Educational engagement initiatives",
        ],
    },
    {
        number: "06",
        icon: Handshake,
        title: "Strategic Institutional Collaboration",
        description:
            "Explore longer-term collaboration with companies and institutions around shared educational objectives and agreed programme priorities.",
        examples: [
            "Joint educational initiatives",
            "Knowledge and expertise sharing",
            "Long-term programme planning",
        ],
    },
];

const CSRSupportModelsSection = () => {
    return (
        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mx-auto max-w-[1320px]">

                {/* Section Heading */}
                <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
                    <div>
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                            <Handshake size={16} />
                            Corporate Support Models
                        </div>

                        <h2 className="max-w-2xl text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                            Different Ways to
                            <span className="text-teal">
                                {" "}Support Educational Access.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-xl text-base leading-8 text-slate-600 lg:justify-self-end">
                        Every organisation has different priorities,
                        capabilities and areas of interest. We aim to
                        explore suitable collaboration models based on
                        educational needs, available resources and
                        mutually agreed objectives.
                    </p>
                </div>

                {/* Support Models Grid */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {supportModels.map((model) => {
                        const Icon = model.icon;

                        return (
                            <article
                                key={model.number}
                                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-off-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/25 hover:shadow-lg sm:p-7"
                            >
                                {/* Card Header */}
                                <div className="flex items-start justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                                        <Icon size={23} />
                                    </div>

                                    <span className="text-sm font-bold tracking-widest text-gold">
                                        {model.number}
                                    </span>
                                </div>

                                {/* Card Content */}
                                <h3 className="mt-6 text-xl font-bold leading-snug text-navy">
                                    {model.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {model.description}
                                </p>

                                {/* Examples */}
                                <div className="mt-6 border-t border-slate-200 pt-5">
                                    <p className="mb-4 text-xs font-bold uppercase tracking-wider text-teal">
                                        Potential Areas
                                    </p>

                                    <ul className="space-y-3">
                                        {model.examples.map((example) => (
                                            <li
                                                key={example}
                                                className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                                            >
                                                <CheckCircle2
                                                    size={17}
                                                    className="mt-0.5 shrink-0 text-teal"
                                                />
                                                {example}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mt-auto flex justify-end pt-6">
                                    <ArrowUpRight
                                        size={19}
                                        className="text-teal transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                    />
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Custom Collaboration Note */}
                <div className="mt-10 rounded-2xl border border-slate-200 bg-mint p-6 sm:p-8">
                    <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
                        <div>
                            <h3 className="text-xl font-bold text-navy">
                                Looking for a Collaboration Model That Fits Your CSR Priorities?
                            </h3>

                            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                                We welcome discussions about potential
                                educational initiatives aligned with your
                                organisation's areas of interest. Scope,
                                budgets, beneficiary numbers, implementation
                                responsibilities and reporting arrangements
                                would need to be evaluated and agreed upon
                                before any formal commitment.
                            </p>
                        </div>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-teal">
                            <Handshake size={25} />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default CSRSupportModelsSection;
