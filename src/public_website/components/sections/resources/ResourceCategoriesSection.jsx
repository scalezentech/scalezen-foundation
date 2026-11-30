
import {
    ArrowUpRight,
    BookOpen,
    GraduationCap,
    Newspaper,
    FileText,
    ClipboardCheck,
    Lightbulb,
    Bell,
    Users
} from "lucide-react";

const categories = [
    {
        id: "learning-materials",
        number: "01",
        icon: BookOpen,
        title: "Learning Materials",
        description:
            "Educational content and study resources designed to support students in strengthening their understanding of important subjects.",
        resources: [
            {
                icon: FileText,
                label: "Study Notes & Learning Guides",
            },
            {
                icon: Lightbulb,
                label: "Concept-Based Learning",
            },
            {
                icon: BookOpen,
                label: "Subject-Wise Resources",
            },
        ],
        status: "Resource Collection",
    },
    {
        id: "exam-preparation",
        number: "02",
        icon: GraduationCap,
        title: "Exam Preparation",
        description:
            "Guidance and practice-oriented resources to help students prepare for school-level scholarship examinations and entrance tests.",
        resources: [
            {
                icon: ClipboardCheck,
                label: "Practice Questions",
            },
            {
                icon: FileText,
                label: "Exam Preparation Guides",
            },
            {
                icon: GraduationCap,
                label: "Assessment Resources",
            },
        ],
        status: "Learning Support",
    },
    {
        id: "foundation-updates",
        number: "03",
        icon: Newspaper,
        title: "Foundation Updates",
        description:
            "Stay informed about Foundation initiatives, educational activities, program announcements, and community engagement.",
        resources: [
            {
                icon: Bell,
                label: "Program Announcements",
            },
            {
                icon: Newspaper,
                label: "Foundation Activities",
            },
            {
                icon: Users,
                label: "Community Updates",
            },
        ],
        status: "Latest Information",
    },
];

const ResourceCategoriesSection = () => {
    return (
        <section
            id="resource-categories"
            className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
            <div className="mx-auto max-w-[1320px]">

                {/* Section Heading */}
                <div className="mb-12 grid gap-5 lg:mb-14 lg:grid-cols-[1fr_0.8fr] lg:items-end">
                    <div>
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                            <BookOpen size={16} />
                            Explore Our Resources
                        </div>

                        <h2 className="max-w-2xl text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-[42px]">
                            Find Resources That
                            <span className="block text-teal">
                                Support Your Learning.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-xl text-[15px] leading-7 text-slate-600 lg:justify-self-end">
                        Explore different areas of educational information
                        and learning support. Our resource categories are
                        designed to make useful information easier to find.
                    </p>
                </div>

                {/* Category Cards */}
                <div className="grid gap-5 lg:grid-cols-3">
                    {categories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <article
                                key={category.id}
                                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-off-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-[0_16px_35px_-22px_rgba(14,59,66,0.3)] sm:p-7"
                            >
                                <div className="mb-6 flex items-center justify-between">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-light-teal text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                                        <Icon size={26} strokeWidth={1.8} />
                                    </div>

                                    <span className="text-sm font-semibold tracking-wider text-slate-300">
                                        {category.number}
                                    </span>
                                </div>

                                <span className="mb-3 w-fit rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-semibold text-navy">
                                    {category.status}
                                </span>

                                <h3 className="mb-3 text-xl font-bold text-navy sm:text-2xl">
                                    {category.title}
                                </h3>

                                <p className="mb-6 flex-1 text-sm leading-7 text-slate-600">
                                    {category.description}
                                </p>

                                <div className="border-t border-slate-200 pt-5">
                                    <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-teal">
                                        What You Can Explore
                                    </h4>

                                    <ul className="space-y-3">
                                        {category.resources.map((resource) => {
                                            const ResourceIcon = resource.icon;

                                            return (
                                                <li
                                                    key={resource.label}
                                                    className="flex items-center gap-3 text-sm text-slate-600"
                                                >
                                                    <ResourceIcon
                                                        size={17}
                                                        className="shrink-0 text-teal"
                                                    />
                                                    {resource.label}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>

                                <div className="mt-6 flex items-center gap-2 border-t border-slate-200 pt-5 text-sm font-semibold text-slate-500">
                                    <span className="h-2 w-2 rounded-full bg-gold" />
                                    Explore this resource area
                                    <ArrowUpRight
                                        size={16}
                                        className="ml-auto text-teal transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                    />
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Supporting Note */}
                <div className="mt-8 rounded-2xl border border-teal/15 bg-light-teal/50 p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal">
                            <Lightbulb size={21} />
                        </div>

                        <div>
                            <h3 className="mb-1 font-semibold text-navy">
                                Resources Will Be Added Progressively
                            </h3>

                            <p className="text-sm leading-6 text-slate-600">
                                Educational materials, practice resources,
                                and Foundation updates will be published as
                                they become available and are reviewed for
                                accuracy and relevance.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ResourceCategoriesSection;
