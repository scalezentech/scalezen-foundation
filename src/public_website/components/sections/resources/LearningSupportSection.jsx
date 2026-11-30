
import {
    BookOpen,
    ClipboardCheck,
    Video,
    FileText,
    ArrowUpRight,
} from "lucide-react";

const learningAreas = [
    {
        number: "01",
        icon: BookOpen,
        title: "Study Materials",
        description:
            "Structured learning notes and subject-based materials designed to help students strengthen their understanding of important concepts.",
        items: ["Subject-wise notes", "Concept explanations", "Revision materials"],
    },
    {
        number: "02",
        icon: ClipboardCheck,
        title: "Practice & Assessments",
        description:
            "Practice opportunities that can help students become familiar with question patterns and evaluate their learning progress.",
        items: ["Practice questions", "Mock assessments", "Progress tracking"],
    },
    {
        number: "03",
        icon: Video,
        title: "Digital Learning",
        description:
            "Accessible digital learning support through educational content that students can use to supplement their preparation.",
        items: ["Recorded lessons", "Topic-based guidance", "Digital learning support"],
    },
    {
        number: "04",
        icon: FileText,
        title: "Exam Guidance",
        description:
            "Useful information to help students and parents understand examination processes and prepare more confidently.",
        items: ["Exam information", "Preparation guidance", "Important updates"],
    },
];

const LearningSupportSection = () => {
    return (
        <section className="bg-off-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mx-auto max-w-[1320px]">

                {/* Section Heading */}
                <div className="mb-12 flex flex-col gap-5 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-light-teal px-4 py-2 text-xs font-semibold tracking-wide text-teal">
                            <BookOpen size={15} />
                            Learning Support
                        </span>

                        <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                            Resources That Make
                            <span className="text-teal"> Learning Easier.</span>
                        </h2>
                    </div>

                    <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                        We aim to make useful educational support more accessible
                        through structured learning materials, practice opportunities,
                        digital content, and examination guidance.
                    </p>
                </div>

                {/* Learning Areas */}
                <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
                    {learningAreas.map((area) => {
                        const Icon = area.icon;

                        return (
                            <article
                                key={area.number}
                                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-[0_16px_35px_-22px_rgba(21,78,86,0.3)] sm:p-7"
                            >
                                <div className="mb-6 flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                                        <Icon size={23} strokeWidth={1.8} />
                                    </div>

                                    <span className="text-sm font-semibold tracking-wider text-slate-300">
                                        {area.number}
                                    </span>
                                </div>

                                <h3 className="mb-3 text-xl font-bold text-navy">
                                    {area.title}
                                </h3>

                                <p className="mb-6 text-sm leading-7 text-slate-600">
                                    {area.description}
                                </p>

                                <div className="mt-auto border-t border-slate-100 pt-5">
                                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-teal">
                                        Planned Resource Types
                                    </p>

                                    <ul className="space-y-2">
                                        {area.items.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-center gap-2 text-sm text-slate-600"
                                            >
                                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                                    <span className="text-xs font-medium text-slate-400">
                                        Content will be added progressively
                                    </span>
                                    <ArrowUpRight
                                        size={17}
                                        className="text-teal transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                    />
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Note */}
                <div className="mt-8 flex items-start gap-3 rounded-2xl border border-teal/15 bg-white p-5 sm:items-center sm:p-6">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-light-teal text-teal">
                        <BookOpen size={19} />
                    </div>

                    <p className="text-sm leading-6 text-slate-600">
                        <span className="font-semibold text-navy">
                            Resource availability:
                        </span>{" "}
                        These are planned learning support areas. Materials and
                        services will be published here as they are developed,
                        reviewed, and approved by the Foundation.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default LearningSupportSection;
