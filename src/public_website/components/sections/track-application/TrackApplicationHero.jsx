
import { Link } from "react-router-dom";
import {
    ArrowRight,
    ClipboardCheck,
    Search,
    ShieldCheck,
} from "lucide-react";

const TrackApplicationHero = () => {
    const highlights = [
        "Check application progress",
        "Understand application status",
        "Know what happens next",
    ];

    return (
        <section className="bg-off-white px-4 pb-16 pt-24 sm:px-6 lg:px-8 lg:pb-20 lg:pt-32">
            <div className="mx-auto max-w-7xl">
                <div className="grid items-center gap-10 overflow-hidden rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-14">

                    {/* Content */}
                    <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-light-teal px-4 py-2 text-sm font-semibold text-teal">
                            <ClipboardCheck size={16} />
                            Application Tracking
                        </div>

                        <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl lg:text-[56px]">
                            Stay Updated on
                            <span className="block text-teal">
                                Your Application Journey.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                            Track your educational support application
                            and understand its progress through a clear
                            and transparent application status system.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href="#track-application"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-dark-teal"
                            >
                                Check Application Status
                                <ArrowRight size={17} />
                            </a>

                            <Link
                                to="/apply"
                                className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3.5 text-sm font-semibold text-navy transition hover:border-teal hover:bg-light-teal"
                            >
                                Application Process
                            </Link>
                        </div>

                        <div className="mt-8 space-y-3">
                            {highlights.map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center gap-3 text-sm text-slate-600"
                                >
                                    <ShieldCheck
                                        size={18}
                                        className="shrink-0 text-teal"
                                    />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Illustration */}
                    <div className="relative">
                        <div className="flex min-h-[340px] items-center justify-center rounded-2xl bg-mint p-6 sm:min-h-[430px] sm:p-10">
                            <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
                                <div className="flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-teal text-teal">
                                        <Search size={25} />
                                    </div>

                                    <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
                                        Portal Coming Soon
                                    </span>
                                </div>

                                <h3 className="mt-6 text-xl font-bold text-navy">
                                    Application Status
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    Your application reference will help
                                    you check your progress once tracking
                                    becomes available.
                                </p>

                                <div className="mt-6 rounded-xl border border-slate-200 bg-off-white p-4">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        Application Reference
                                    </p>

                                    <div className="mt-2 flex items-center gap-2 text-sm text-slate-400">
                                        <ClipboardCheck size={17} />
                                        Available after application submission
                                    </div>
                                </div>

                                <div className="mt-5 flex items-center gap-3 rounded-xl bg-light-teal/60 p-4">
                                    <ShieldCheck
                                        size={21}
                                        className="shrink-0 text-teal"
                                    />

                                    <p className="text-xs leading-5 text-slate-600">
                                        Application information should
                                        remain accessible only to
                                        authorised applicants and guardians.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default TrackApplicationHero;
