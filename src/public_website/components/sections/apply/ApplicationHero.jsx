
import { Link } from "react-router-dom";
import {
    ArrowRight,
    BookOpen,
    CheckCircle2,
    GraduationCap,
    ShieldCheck,
} from "lucide-react";

const ApplicationHero = () => {
    const highlights = [
        "No application fee",
        "No documents required initially",
        "For eligible students",
    ];

    return (
        <section className="bg-off-white px-4 pb-16 pt-24 sm:px-6 lg:px-8 lg:pb-20 lg:pt-32">
            <div className="mx-auto max-w-7xl">
                <div className="grid items-center gap-10 overflow-hidden rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-14">

                    {/* Content */}
                    <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                            <GraduationCap size={16} />
                            Student Application
                        </div>

                        <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl lg:text-[56px]">
                            Take the First Step Towards
                            <span className="block text-teal">
                                Better Learning Opportunities.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                            Explore educational support opportunities from
                            ScaleZen Foundation. Students and parents can
                            learn about available programmes and submit an
                            application for consideration.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                to="/programs"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-dark-teal"
                            >
                                Explore Programmes
                                <ArrowRight size={17} />
                            </Link>

                            <a
                                href="#application-process"
                                className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3.5 text-sm font-semibold text-navy transition hover:border-teal hover:bg-light-teal"
                            >
                                How to Apply
                            </a>
                        </div>

                        <div className="mt-8 space-y-3">
                            {highlights.map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center gap-3 text-sm text-slate-600"
                                >
                                    <CheckCircle2
                                        size={18}
                                        className="shrink-0 text-teal"
                                    />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Image */}
                    <div className="relative">
                        <div className="overflow-hidden rounded-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85"
                                alt="Students learning together in a classroom"
                                className="h-[340px] w-full object-cover sm:h-[430px] lg:h-[490px]"
                            />
                        </div>

                        <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:left-6 sm:right-6">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-light-teal text-teal">
                                    <ShieldCheck size={25} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-navy">
                                        A Transparent Application Process
                                    </h3>
                                    <p className="mt-1 text-sm leading-6 text-slate-500">
                                        Every application is reviewed against
                                        the eligibility criteria of the
                                        respective programme.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="mt-12 flex items-start justify-center gap-3 text-center">
                    <BookOpen
                        size={19}
                        className="mt-1 shrink-0 text-teal"
                    />
                    <p className="max-w-2xl text-sm leading-7 text-slate-500">
                        Submitting an application does not guarantee
                        selection or programme access. Support is subject
                        to programme availability, eligibility and review.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ApplicationHero;
