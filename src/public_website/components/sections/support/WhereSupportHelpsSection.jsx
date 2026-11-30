
import {
    GraduationCap,
    BookOpen,
    ClipboardCheck,
    MonitorPlay,
    Users,
    School,
    ArrowRight,
} from "lucide-react";

const supportAreas = [
    {
        icon: GraduationCap,
        number: "01",
        title: "Competitive Exam Preparation",
        description:
            "Help explore access to structured preparation for scholarship examinations, Navodaya entrance examinations and other school-level competitive exams.",
        examples: [
            "Scholarship exam preparation",
            "Navodaya entrance guidance",
            "Practice and revision support",
        ],
    },
    {
        icon: BookOpen,
        number: "02",
        title: "Learning Resources",
        description:
            "Support the development and accessibility of useful educational materials that help students strengthen their understanding.",
        examples: [
            "Study notes and learning materials",
            "Practice questions",
            "Recorded educational lessons",
        ],
    },
    {
        icon: ClipboardCheck,
        number: "03",
        title: "Assessment & Progress",
        description:
            "Explore assessment opportunities that help students understand their progress and identify areas where they need additional support.",
        examples: [
            "Practice assessments",
            "Mock examinations",
            "Learning progress reviews",
        ],
    },
    {
        icon: MonitorPlay,
        number: "04",
        title: "Digital Learning Access",
        description:
            "Explore responsible ways to make digital learning resources and educational technology more accessible to eligible students.",
        examples: [
            "Digital learning resources",
            "Online educational support",
            "Technology-enabled assessments",
        ],
    },
    {
        icon: Users,
        number: "05",
        title: "Mentorship & Guidance",
        description:
            "Encourage students through academic guidance, career awareness and opportunities to learn from experienced individuals.",
        examples: [
            "Academic mentorship",
            "Career awareness sessions",
            "Student guidance workshops",
        ],
    },
    {
        icon: School,
        number: "06",
        title: "School & Community Outreach",
        description:
            "Explore collaboration with schools and community organisations to identify educational needs and reach underserved students.",
        examples: [
            "School-level outreach",
            "Community learning initiatives",
            "Student awareness programmes",
        ],
    },
];

const WhereSupportHelpsSection = () => {
    return (
        <section
            id="where-support-helps"
            className="bg-off-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
            <div className="mx-auto max-w-[1320px]">

                {/* Section Heading */}
                <div className="mx-auto mb-14 max-w-3xl text-center">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <GraduationCap size={16} />
                        Areas of Educational Support
                    </div>

                    <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                        Where Future Support
                        <span className="text-teal"> Could Make a Difference.</span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                        We are exploring initiatives across different
                        aspects of student development. These are potential
                        areas of support, subject to programme planning,
                        available resources and appropriate approvals.
                    </p>
                </div>

                {/* Support Cards */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {supportAreas.map((area) => {
                        const Icon = area.icon;

                        return (
                            <article
                                key={area.number}
                                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-lg sm:p-7"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                                        <Icon size={23} />
                                    </div>

                                    <span className="text-sm font-semibold text-slate-300">
                                        {area.number}
                                    </span>
                                </div>

                                <h3 className="mt-6 text-xl font-bold text-navy">
                                    {area.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {area.description}
                                </p>

                                <div className="mt-6 border-t border-slate-100 pt-5">
                                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-teal">
                                        Potential Focus Areas
                                    </p>

                                    <ul className="space-y-3">
                                        {area.examples.map((example) => (
                                            <li
                                                key={example}
                                                className="flex items-start gap-2.5 text-sm text-slate-600"
                                            >
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                                                <span>{example}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Disclaimer */}
                <div className="mt-10 rounded-2xl border border-teal/15 bg-light-teal/50 p-6 sm:p-7">
                    <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-teal">
                            <BookOpen size={19} />
                        </div>

                        <div>
                            <h3 className="font-bold text-navy">
                                How These Support Areas Will Be Developed
                            </h3>

                            <p className="mt-2 text-sm leading-7 text-slate-600">
                                These areas describe potential future
                                initiatives, not confirmed programmes or
                                currently available benefits. Any initiative
                                will be developed after assessing student
                                needs, programme feasibility, resources,
                                eligibility and applicable requirements.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default WhereSupportHelpsSection;
