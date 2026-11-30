
import { Link } from "react-router-dom";
import {
    ArrowRight,
    BookOpen,
    ClipboardCheck,
    FileCheck,
    Search,
    ShieldCheck,
    UserCheck,
} from "lucide-react";

const ApplicationProcessSection = () => {
    const steps = [
        {
            number: "01",
            icon: BookOpen,
            title: "Explore Programmes",
            description:
                "Explore the educational initiatives and check the specific eligibility requirements of the programme you are interested in.",
        },
        {
            number: "02",
            icon: ClipboardCheck,
            title: "Submit Application",
            description:
                "Complete the application form with accurate student and parent or guardian information. No initial document upload is required.",
        },
        {
            number: "03",
            icon: Search,
            title: "Application Review",
            description:
                "The Foundation reviews submitted information against the programme's eligibility criteria and available capacity.",
        },
        {
            number: "04",
            icon: FileCheck,
            title: "Receive a Decision",
            description:
                "The applicant is informed whether the application is approved, waitlisted, not approved or requires additional information.",
        },
        {
            number: "05",
            icon: UserCheck,
            title: "Support Activation",
            description:
                "If approved, the student receives instructions for accessing the specific educational support offered by the programme.",
        },
    ];

    return (
        <section
            id="application-process"
            className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
        >
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                        <ClipboardCheck size={16} />
                        How It Works
                    </span>

                    <h2 className="mt-5 text-3xl font-bold leading-tight text-navy sm:text-4xl">
                        A Simple and Transparent
                        <span className="block text-teal">
                            Application Journey
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600">
                        We aim to make the application process clear and
                        accessible for students, parents and guardians
                        at every stage.
                    </p>
                </div>

                {/* Steps */}
                <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <article
                                key={step.number}
                                className="relative flex h-full flex-col rounded-2xl border border-slate-200 bg-off-white p-6"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                                        <Icon size={23} />
                                    </div>

                                    <span className="text-sm font-bold text-gold">
                                        {step.number}
                                    </span>
                                </div>

                                <h3 className="mt-6 text-lg font-bold text-navy">
                                    {step.title}
                                </h3>

                                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                                    {step.description}
                                </p>

                                {index !== steps.length - 1 && (
                                    <div className="absolute -right-3 top-11 z-10 hidden h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-teal lg:flex">
                                        <ArrowRight size={13} />
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>

                {/* Status Information */}
                <div className="mt-12 rounded-[28px] border border-slate-200 bg-off-white p-6 sm:p-8 lg:p-10">
                    <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

                        <div>
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                                <ShieldCheck size={24} />
                            </div>

                            <h3 className="mt-5 text-2xl font-bold text-navy">
                                Stay Informed About Your Application
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-slate-600">
                                Each application should have a clear
                                review status so students and guardians
                                can understand what happens next.
                            </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                            {[
                                "Submitted",
                                "Under Review",
                                "More Information Required",
                                "Approved",
                                "Waitlisted",
                                "Not Approved",
                                "Access Activated",
                                "Completed",
                            ].map((status, index) => (
                                <div
                                    key={status}
                                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3"
                                >
                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-light-teal text-xs font-bold text-teal">
                                        {index + 1}
                                    </span>

                                    <span className="text-sm font-medium text-navy">
                                        {status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="mt-10 text-center">
                    <p className="text-sm leading-7 text-slate-500">
                        Applications will be accepted only when an
                        approved programme officially opens.
                    </p>

                    <Link
                        to="/contact"
                        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal transition hover:text-dark-teal"
                    >
                        Have a question about the process?
                        <ArrowRight size={16} />
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default ApplicationProcessSection;
