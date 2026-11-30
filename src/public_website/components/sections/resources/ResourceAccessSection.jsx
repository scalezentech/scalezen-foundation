
import {
    Search,
    BookOpen,
    GraduationCap,
    BookmarkCheck,
    ArrowRight,
    ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const accessSteps = [
    {
        number: "01",
        icon: Search,
        title: "Explore Resources",
        description:
            "Browse available learning materials, examination guidance, and educational updates based on your needs.",
    },
    {
        number: "02",
        icon: BookmarkCheck,
        title: "Choose What You Need",
        description:
            "Identify relevant resources according to your subject, learning level, or examination preparation.",
    },
    {
        number: "03",
        icon: BookOpen,
        title: "Learn & Practise",
        description:
            "Use published materials and practice opportunities to strengthen your understanding and preparation.",
    },
    {
        number: "04",
        icon: GraduationCap,
        title: "Keep Progressing",
        description:
            "Continue learning through available resources and explore relevant Foundation programs when applicable.",
    },
];

const ResourceAccessSection = () => {
    return (
        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mx-auto max-w-[1320px]">

                {/* Heading */}
                <div className="mx-auto mb-14 max-w-3xl text-center">
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-light-teal px-4 py-2 text-xs font-semibold tracking-wide text-teal">
                        <BookmarkCheck size={15} />
                        Getting Started
                    </span>

                    <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                        Making Learning Resources
                        <span className="text-teal"> Easier to Access.</span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                        Finding the right educational information should be simple.
                        Our aim is to make published resources easy to discover and
                        useful for students, parents, and educators.
                    </p>
                </div>

                {/* Steps */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {accessSteps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <article
                                key={step.number}
                                className="relative flex h-full flex-col rounded-2xl border border-slate-200 bg-off-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-[0_16px_35px_-22px_rgba(21,78,86,0.3)]"
                            >
                                <div className="mb-6 flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                                        <Icon size={22} strokeWidth={1.8} />
                                    </div>

                                    <span className="text-sm font-semibold tracking-wider text-slate-300">
                                        {step.number}
                                    </span>
                                </div>

                                <h3 className="mb-3 text-lg font-bold text-navy">
                                    {step.title}
                                </h3>

                                <p className="flex-1 text-sm leading-7 text-slate-600">
                                    {step.description}
                                </p>

                                {index !== accessSteps.length - 1 && (
                                    <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-teal">
                                        <span>Next step</span>
                                        <ArrowRight size={14} />
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>

                {/* Accessibility Note */}
                <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-teal/15 bg-mint p-6 sm:flex-row sm:items-center sm:p-8">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-teal shadow-sm">
                        <ShieldCheck size={24} />
                    </div>

                    <div className="flex-1">
                        <h3 className="mb-2 text-lg font-bold text-navy">
                            Learning Should Be Accessible to Everyone
                        </h3>
                        <p className="text-sm leading-7 text-slate-600">
                            We aim to make educational information clear and accessible
                            to students and families from different backgrounds.
                            Resource availability, language options, and access
                            conditions will be communicated with each published resource.
                        </p>
                    </div>

                    <Link
                        to="/contact"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-dark-teal"
                    >
                        Need Help?
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ResourceAccessSection;
