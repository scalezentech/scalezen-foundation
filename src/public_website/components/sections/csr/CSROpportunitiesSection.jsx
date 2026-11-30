
import {
    GraduationCap,
    BookOpen,
    ClipboardCheck,
    Laptop,
    Users,
    School,
    ArrowUpRight,
    Handshake,
} from "lucide-react";

const opportunities = [
    {
        number: "01",
        icon: GraduationCap,
        title: "Competitive Exam Preparation",
        description:
            "Explore support for students preparing for school scholarship examinations, Navodaya entrance examinations and other educational assessments.",
        contributions: [
            "Learning and preparation resources",
            "Practice questions and mock tests",
            "Structured exam guidance",
        ],
    },
    {
        number: "02",
        icon: BookOpen,
        title: "Learning Resources & Materials",
        description:
            "Help explore access to useful educational materials that support students in strengthening their understanding and developing learning skills.",
        contributions: [
            "Digital study materials",
            "Recorded educational lessons",
            "Subject-based learning resources",
        ],
    },
    {
        number: "03",
        icon: ClipboardCheck,
        title: "Assessment & Progress Support",
        description:
            "Support the development of assessment opportunities that help students practise, understand their progress and identify learning gaps.",
        contributions: [
            "Practice assessments",
            "Mock examination opportunities",
            "Learning progress monitoring",
        ],
    },
    {
        number: "04",
        icon: Laptop,
        title: "Digital Learning Access",
        description:
            "Explore responsible technology-enabled learning support that can help students access educational resources beyond traditional classroom settings.",
        contributions: [
            "Digital learning access",
            "Online educational resources",
            "Technology-enabled learning initiatives",
        ],
    },
    {
        number: "05",
        icon: Users,
        title: "Student Guidance & Mentorship",
        description:
            "Encourage opportunities for students to receive academic guidance, career awareness and mentorship from experienced individuals.",
        contributions: [
            "Mentorship interactions",
            "Career awareness sessions",
            "Educational guidance workshops",
        ],
    },
    {
        number: "06",
        icon: School,
        title: "School & Community Outreach",
        description:
            "Explore collaborations that help identify educational needs and connect underserved students and schools with suitable learning initiatives.",
        contributions: [
            "School outreach activities",
            "Community awareness programmes",
            "Student identification support",
        ],
    },
];

const CSROpportunitiesSection = () => {
    return (
        <section
            id="csr-opportunities"
            className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
            <div className="mx-auto max-w-[1320px]">

                {/* Section Heading */}
                <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
                    <div>
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                            <Handshake size={16} />
                            Areas for CSR Collaboration
                        </div>

                        <h2 className="max-w-2xl text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                            Where Your Support
                            <span className="text-teal">
                                {" "}Could Make a Difference.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-xl text-base leading-8 text-slate-600 lg:justify-self-end">
                        Corporate partners can explore different ways
                        to contribute towards educational access and
                        student development. The scope of each initiative
                        will depend on identified needs, available resources
                        and mutually agreed objectives.
                    </p>
                </div>

                {/* Opportunities Grid */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {opportunities.map((item) => {
                        const Icon = item.icon;

                        return (
                            <article
                                key={item.number}
                                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-off-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/25 hover:shadow-lg sm:p-7"
                            >
                                {/* Card Header */}
                                <div className="flex items-start justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                                        <Icon size={23} />
                                    </div>

                                    <span className="text-sm font-bold tracking-widest text-gold">
                                        {item.number}
                                    </span>
                                </div>

                                {/* Card Content */}
                                <h3 className="mt-6 text-xl font-bold leading-snug text-navy">
                                    {item.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {item.description}
                                </p>

                                {/* Contribution Areas */}
                                <div className="mt-6 border-t border-slate-200 pt-5">
                                    <p className="mb-4 text-xs font-bold uppercase tracking-wider text-teal">
                                        Potential Areas of Support
                                    </p>

                                    <ul className="space-y-3">
                                        {item.contributions.map((contribution) => (
                                            <li
                                                key={contribution}
                                                className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                                            >
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                                                {contribution}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Bottom Accent */}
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

                {/* Important Note */}
                <div className="mt-10 rounded-2xl border border-gold/25 bg-[#FFF9EC] p-6 sm:p-8">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-navy">
                            <Handshake size={20} />
                        </div>

                        <div>
                            <h3 className="font-bold text-navy">
                                About These Collaboration Opportunities
                            </h3>

                            <p className="mt-2 text-sm leading-7 text-slate-600">
                                These are potential areas for future
                                collaboration, not currently confirmed
                                funded programmes or sponsorship commitments.
                                Programme availability, eligibility, budgets,
                                implementation arrangements and reporting
                                requirements will be defined after appropriate
                                organisational and compliance reviews.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default CSROpportunitiesSection;
