
import {
    ShieldCheck,
    FileText,
    LockKeyhole,
    ChartNoAxesCombined,
    Scale,
    Eye,
} from "lucide-react";

const transparencyPrinciples = [
    {
        icon: Scale,
        title: "Responsible Resource Utilisation",
        description:
            "Any future financial or material support will be managed according to approved purposes, documented processes and applicable requirements.",
    },
    {
        icon: FileText,
        title: "Clear Documentation",
        description:
            "Programme activities, relevant decisions and resource utilisation will be documented to support accountability and appropriate oversight.",
    },
    {
        icon: LockKeyhole,
        title: "Student Privacy & Safeguarding",
        description:
            "Student information will be handled responsibly, with appropriate privacy safeguards, access controls and consent processes.",
    },
    {
        icon: ChartNoAxesCombined,
        title: "Honest Progress Reporting",
        description:
            "Future programme updates will focus on verifiable activities, participation and outcomes rather than unsupported impact claims.",
    },
];

const accountabilityPoints = [
    "Clear programme objectives and eligibility criteria",
    "Appropriate review and approval processes",
    "Responsible handling of financial and material resources",
    "Protection of student information and personal data",
    "Accurate communication about programme progress",
    "Compliance with applicable legal requirements",
];

const TransparencySection = () => {
    return (
        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mx-auto max-w-[1320px]">

                {/* Heading */}
                <div className="mx-auto mb-14 max-w-3xl text-center">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <ShieldCheck size={16} />
                        Transparency & Accountability
                    </div>

                    <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                        Trust Is Built Through
                        <span className="text-teal"> Responsible Action.</span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                        Supporting an educational mission requires more than
                        good intentions. It requires responsible management,
                        clear communication and respect for the students
                        and communities involved.
                    </p>
                </div>

                {/* Principles */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {transparencyPrinciples.map((item) => {
                        const Icon = item.icon;

                        return (
                            <article
                                key={item.title}
                                className="rounded-2xl border border-slate-200 bg-off-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-lg"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                                    <Icon size={23} />
                                </div>

                                <h3 className="mt-6 text-lg font-bold text-navy">
                                    {item.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {item.description}
                                </p>
                            </article>
                        );
                    })}
                </div>

                {/* Accountability Panel */}
                <div className="mt-10 grid gap-8 rounded-2xl border border-slate-200 bg-off-white p-7 sm:p-9 lg:grid-cols-2 lg:gap-12 lg:p-11">

                    <div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                            <Eye size={24} />
                        </div>

                        <h3 className="mt-6 text-2xl font-bold text-navy">
                            Our Approach to Accountability
                        </h3>

                        <p className="mt-4 text-sm leading-8 text-slate-600">
                            As the Foundation establishes its programmes
                            and operations, appropriate governance and
                            accountability processes will be developed.
                            We aim to communicate clearly about what is
                            planned, what is approved and what has actually
                            been implemented.
                        </p>
                    </div>

                    <div className="rounded-2xl bg-white p-6 sm:p-7">
                        <h4 className="text-lg font-bold text-navy">
                            Principles We Aim to Follow
                        </h4>

                        <ul className="mt-6 space-y-4">
                            {accountabilityPoints.map((point) => (
                                <li
                                    key={point}
                                    className="flex items-start gap-3"
                                >
                                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-light-teal text-teal">
                                        <ShieldCheck size={13} />
                                    </div>

                                    <span className="text-sm leading-6 text-slate-600">
                                        {point}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Important Notice */}
                <div className="mt-8 rounded-2xl border border-gold/30 bg-[#FFFAEF] p-6 sm:p-7">
                    <h4 className="font-bold text-navy">
                        Important Information About Financial Support
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-slate-600">
                        ScaleZen Foundation is in the process of preparing
                        for registration. Financial contributions are not
                        being accepted through this website at this stage.
                        Any future contribution process will be introduced
                        only after the relevant legal registration,
                        eligibility and compliance requirements have
                        been verified.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default TransparencySection;
