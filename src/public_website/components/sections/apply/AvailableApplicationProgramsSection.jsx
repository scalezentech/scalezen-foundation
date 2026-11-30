
import { Link } from "react-router-dom";
import {
    ArrowRight,
    BookOpen,
    GraduationCap,
    Laptop,
    Target,
    ClipboardCheck,
    Lightbulb,
} from "lucide-react";

const AvailableApplicationProgramsSection = () => {
    const programs = [
        {
            number: "01",
            icon: GraduationCap,
            title: "Scholarship Exam Preparation",
            description:
                "Proposed learning support for students preparing for school-level scholarship examinations through structured study materials and practice.",
            support: [
                "Exam preparation resources",
                "Practice questions",
                "Learning guidance",
            ],
        },
        {
            number: "02",
            icon: BookOpen,
            title: "Navodaya Entrance Preparation",
            description:
                "Proposed educational support for students preparing for Jawahar Navodaya Vidyalaya entrance examinations.",
            support: [
                "Subject-wise practice",
                "Mock assessment resources",
                "Exam preparation guidance",
            ],
        },
        {
            number: "03",
            icon: Target,
            title: "Competitive Exam Preparation",
            description:
                "Learning support for students interested in participating in other school-level competitive examinations.",
            support: [
                "Practice-based learning",
                "Assessment opportunities",
                "Exam-related guidance",
            ],
        },
        {
            number: "04",
            icon: Laptop,
            title: "Digital Learning Support",
            description:
                "Potential access to digital educational resources that can support students in their regular learning journey.",
            support: [
                "Digital learning materials",
                "Recorded educational lessons",
                "Online practice resources",
            ],
        },
        {
            number: "05",
            icon: ClipboardCheck,
            title: "Learning Assessment Support",
            description:
                "Proposed assessment opportunities to help students understand their learning progress and identify areas for improvement.",
            support: [
                "Practice assessments",
                "Progress tracking",
                "Learning improvement guidance",
            ],
        },
        {
            number: "06",
            icon: Lightbulb,
            title: "Student Guidance & Mentorship",
            description:
                "Potential guidance initiatives to help students understand educational pathways and make informed learning decisions.",
            support: [
                "Academic guidance",
                "Mentorship opportunities",
                "Educational awareness",
            ],
        },
    ];

    return (
        <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <BookOpen size={16} />
                        Educational Opportunities
                    </span>

                    <h2 className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-4xl">
                        Explore the Programmes
                        <span className="block text-teal">
                            We Aim to Develop
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600">
                        ScaleZen Foundation aims to support students through
                        accessible educational initiatives. Explore the
                        proposed areas of support below.
                    </p>
                </div>

                {/* Programme Cards */}
                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {programs.map((program) => {
                        const Icon = program.icon;

                        return (
                            <article
                                key={program.number}
                                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-off-white p-6 transition duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-lg"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                                        <Icon size={23} />
                                    </div>

                                    <span className="text-sm font-bold text-gold">
                                        {program.number}
                                    </span>
                                </div>

                                <h3 className="mt-6 text-xl font-bold text-navy">
                                    {program.title}
                                </h3>

                                <p className="mt-3 min-h-[104px] text-sm leading-7 text-slate-600">
                                    {program.description}
                                </p>

                                <div className="mt-5 border-t border-slate-200 pt-5">
                                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-teal">
                                        Potential Support
                                    </p>

                                    <ul className="space-y-3">
                                        {program.support.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2 text-sm text-slate-600"
                                            >
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mt-auto pt-6">
                                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                                        <span className="h-2 w-2 rounded-full bg-gold" />
                                        Proposed initiative
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Notice */}
                <div className="mt-10 rounded-2xl border border-teal/15 bg-light-teal/50 p-6 sm:p-7">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal">
                            <GraduationCap size={22} />
                        </div>

                        <div>
                            <h3 className="font-bold text-navy">
                                Important Programme Information
                            </h3>

                            <p className="mt-2 text-sm leading-7 text-slate-600">
                                These are proposed areas of educational
                                support, not currently confirmed or open
                                application programmes. Application
                                availability, eligibility criteria and
                                support details will be published after
                                the respective initiatives are formally
                                approved.
                            </p>

                            <Link
                                to="/contact"
                                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal transition hover:text-dark-teal"
                            >
                                Contact the Foundation
                                <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AvailableApplicationProgramsSection;
