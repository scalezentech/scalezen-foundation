
import {
    ShieldCheck,
    FileText,
    LockKeyhole,
    ChartNoAxesCombined,
    Scale,
    ClipboardCheck,
    CheckCircle2,
} from "lucide-react";

const transparencyAreas = [
    {
        number: "01",
        icon: ShieldCheck,
        title: "Responsible Resource Utilisation",
        description:
            "We aim to establish clear processes for planning and documenting the use of resources allocated to approved educational initiatives.",
        points: [
            "Defined programme objectives and budgets",
            "Documented resource allocation",
            "Responsible utilisation practices",
        ],
    },
    {
        number: "02",
        icon: FileText,
        title: "Programme Documentation",
        description:
            "Appropriate records will be maintained to support programme implementation, institutional coordination and agreed reporting requirements.",
        points: [
            "Programme activity records",
            "Relevant supporting documentation",
            "Defined implementation responsibilities",
        ],
    },
    {
        number: "03",
        icon: LockKeyhole,
        title: "Student Privacy & Safeguarding",
        description:
            "Student information must be handled carefully, with appropriate safeguards for minors and limited access to personal information.",
        points: [
            "Collect only necessary information",
            "Protect student and guardian details",
            "Use appropriate consent procedures",
        ],
    },
    {
        number: "04",
        icon: ChartNoAxesCombined,
        title: "Monitoring & Outcome Reporting",
        description:
            "We aim to monitor programme participation and relevant learning indicators, sharing verified information with stakeholders as agreed.",
        points: [
            "Participation and engagement records",
            "Relevant programme indicators",
            "Evidence-based progress reporting",
        ],
    },
];

const governancePrinciples = [
    {
        icon: Scale,
        title: "Fairness & Accountability",
        description:
            "Clearly defined selection criteria and documented programme responsibilities.",
    },
    {
        icon: ClipboardCheck,
        title: "Appropriate Oversight",
        description:
            "Programme planning and implementation subject to suitable review and approval processes.",
    },
    {
        icon: CheckCircle2,
        title: "Honest Communication",
        description:
            "Share verified programme information and avoid unsupported claims about outcomes.",
    },
];

const CSRTransparencySection = () => {
    return (
        <section className="bg-off-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mx-auto max-w-[1320px]">

                {/* Section Heading */}
                <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
                    <div>
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                            <ShieldCheck size={16} />
                            Transparency & Accountability
                        </div>

                        <h2 className="max-w-2xl text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                            Building Trust Through
                            <span className="text-teal">
                                {" "}Responsible Practices.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-xl text-base leading-8 text-slate-600 lg:justify-self-end">
                        Meaningful corporate partnerships require more
                        than shared intentions. They need responsible
                        planning, appropriate documentation, student
                        safeguards and honest communication about
                        programme progress.
                    </p>
                </div>

                {/* Transparency Areas */}
                <div className="grid gap-6 sm:grid-cols-2">
                    {transparencyAreas.map((area) => {
                        const Icon = area.icon;

                        return (
                            <article
                                key={area.number}
                                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                                        <Icon size={23} />
                                    </div>

                                    <span className="text-sm font-bold tracking-widest text-gold">
                                        {area.number}
                                    </span>
                                </div>

                                <h3 className="mt-6 text-xl font-bold text-navy sm:text-2xl">
                                    {area.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {area.description}
                                </p>

                                <ul className="mt-6 space-y-3 border-t border-slate-200 pt-5">
                                    {area.points.map((point) => (
                                        <li
                                            key={point}
                                            className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                                        >
                                            <CheckCircle2
                                                size={17}
                                                className="mt-0.5 shrink-0 text-teal"
                                            />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        );
                    })}
                </div>

                {/* Governance Principles */}
                <div className="mt-10 rounded-2xl border border-teal/15 bg-light-teal/50 p-6 sm:p-9">
                    <div className="mb-8 max-w-2xl">
                        <h3 className="text-2xl font-bold text-navy">
                            Principles That Guide Our Approach
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                            We aim to build future partnerships around
                            responsible practices that protect students
                            and create confidence among institutional
                            collaborators.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        {governancePrinciples.map((principle) => {
                            const Icon = principle.icon;

                            return (
                                <div
                                    key={principle.title}
                                    className="rounded-xl border border-white bg-white p-5"
                                >
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-light-teal text-teal">
                                        <Icon size={21} />
                                    </div>

                                    <h4 className="mt-4 font-bold text-navy">
                                        {principle.title}
                                    </h4>

                                    <p className="mt-2 text-sm leading-7 text-slate-600">
                                        {principle.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Compliance Disclaimer */}
                <div className="mt-8 rounded-2xl border border-gold/25 bg-[#FFF9EC] p-6 sm:p-8">
                    <h3 className="font-bold text-navy">
                        Organisational & Regulatory Compliance
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-600">
                        Formal CSR funding arrangements will be considered
                        only after the Foundation's legal registration,
                        applicable eligibility requirements and relevant
                        statutory compliance have been verified. Any
                        partnership will be subject to applicable laws,
                        documented agreements and the agreed reporting
                        framework.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default CSRTransparencySection;
