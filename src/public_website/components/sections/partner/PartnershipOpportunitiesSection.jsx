
import {
    ArrowRight,
    BookOpen,
    Building2,
    GraduationCap,
    HeartHandshake,
    Laptop,
    Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const opportunities = [
    {
        icon: Users,
        number: "01",
        title: "Student Outreach & Identification",
        description:
            "Work with schools and community organisations to help students discover educational support opportunities and understand relevant application processes.",
        points: [
            "Community awareness activities",
            "Student outreach and identification",
            "School-level coordination",
        ],
    },
    {
        icon: BookOpen,
        number: "02",
        title: "Educational Programme Collaboration",
        description:
            "Collaborate on learning initiatives that aim to improve access to educational resources and competitive examination preparation.",
        points: [
            "Learning programme support",
            "Exam preparation initiatives",
            "Academic resource development",
        ],
    },
    {
        icon: GraduationCap,
        number: "03",
        title: "Mentorship & Knowledge Sharing",
        description:
            "Bring educators, professionals and experienced individuals together to support students through guidance, mentorship and knowledge-sharing activities.",
        points: [
            "Student mentoring",
            "Career awareness sessions",
            "Educational workshops",
        ],
    },
    {
        icon: Laptop,
        number: "04",
        title: "Digital & Learning Support",
        description:
            "Explore opportunities to contribute expertise, educational content and technology resources that support accessible learning.",
        points: [
            "Digital learning resources",
            "Assessment and practice support",
            "Technology collaboration",
        ],
    },
    {
        icon: HeartHandshake,
        number: "05",
        title: "Community & Implementation Support",
        description:
            "Work alongside local organisations to understand community needs and support the responsible implementation of educational initiatives.",
        points: [
            "Local coordination",
            "Community engagement",
            "Programme implementation support",
        ],
    },
    {
        icon: Building2,
        number: "06",
        title: "Institutional & CSR Collaboration",
        description:
            "Companies, CSR teams and institutions can explore future sponsorship and resource-support opportunities aligned with educational objectives.",
        points: [
            "Institutional sponsorship discussions",
            "CSR collaboration enquiries",
            "Resource and programme support",
        ],
        featured: true,
    },
];

const PartnershipOpportunitiesSection = () => {
    return (
        <section className="bg-off-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mx-auto max-w-[1320px]">

                {/* Section Heading */}
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <HeartHandshake size={16} />
                        Ways to Collaborate
                    </div>

                    <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                        Turn Shared Goals Into
                        <span className="text-teal">
                            {" "}Meaningful Action.
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                        Partnerships can take many forms. Explore the areas
                        where your organisation's knowledge, resources and
                        experience may contribute to expanding educational
                        opportunities.
                    </p>
                </div>

                {/* Opportunity Cards */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {opportunities.map((item) => {
                        const Icon = item.icon;

                        return (
                            <article
                                key={item.number}
                                className={`group flex h-full flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                                    item.featured
                                        ? "border-teal/30 bg-mint"
                                        : "border-slate-200 bg-white"
                                }`}
                            >
                                <div className="mb-6 flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                                        <Icon size={23} />
                                    </div>

                                    <span className="text-sm font-bold tracking-wider text-gold">
                                        {item.number}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold leading-7 text-navy">
                                    {item.title}
                                </h3>

                                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                                    {item.description}
                                </p>

                                <div className="mt-6 border-t border-slate-200 pt-5">
                                    <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-teal">
                                        Possible Contributions
                                    </h4>

                                    <ul className="space-y-3">
                                        {item.points.map((point) => (
                                            <li
                                                key={point}
                                                className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
                                            >
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {item.featured && (
                                    <Link
                                        to="/csr-partnerships"
                                        className="mt-6 inline-flex items-center justify-between gap-3 rounded-xl bg-teal px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-dark-teal"
                                    >
                                        Explore CSR Partnerships
                                        <ArrowRight size={17} />
                                    </Link>
                                )}
                            </article>
                        );
                    })}
                </div>

                {/* Bottom Note */}
                <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-5">
                    <p className="text-center text-sm leading-7 text-slate-600">
                        The opportunities listed above represent potential
                        areas of collaboration. Specific activities will
                        depend on programme priorities, available resources,
                        organisational suitability and mutually agreed terms.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default PartnershipOpportunitiesSection;
